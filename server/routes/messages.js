// message.js
const Message = require("../models/Message");

const users = {}; // { userId: socketId }

module.exports = (io) => {
  io.on("connection", (socket) => {
    console.log("✅ New client connected:", socket.id);

    // --- Join User ---
    socket.on("join", (userId) => {
      users[userId] = socket.id;
      console.log("👤 User joined:", userId);
      io.emit("onlineUsers", Object.keys(users)); // notify everyone
    });

    // --- Send + Save Message ---
    socket.on("message:send", async (msg) => {
      console.log("📩 Message received:", msg);

      try {
        const newMessage = new Message({
          senderId: msg.senderId,
          receiverId: msg.receiverId,
          text: msg.text,
          timestamp: msg.timestamp || new Date(),
          delivered: false,
          read: false,
        });

        await newMessage.save();
        console.log("💾 Message saved to DB");

        const receiverSocket = users[msg.receiverId];

        // deliver to receiver if online
        if (receiverSocket) {
          io.to(receiverSocket).emit("message:new", newMessage);
          newMessage.delivered = true;
          await newMessage.save();
        }

        // confirm back to sender
        socket.emit("message:new", newMessage);

      } catch (err) {
        console.error("❌ DB Save Error:", err);
      }
    });

    // --- Typing Indicator ---
    socket.on("typing:start", ({ senderId, receiverId }) => {
      const receiverSocket = users[receiverId];
      if (receiverSocket) {
        io.to(receiverSocket).emit("typing:start", { senderId });
      }
    });

    socket.on("typing:stop", ({ senderId, receiverId }) => {
      const receiverSocket = users[receiverId];
      if (receiverSocket) {
        io.to(receiverSocket).emit("typing:stop", { senderId });
      }
    });

    // --- Message Delivered ---
    socket.on("message:delivered", async ({ messageId }) => {
      try {
        const msg = await Message.findById(messageId);
        if (msg) {
          msg.delivered = true;
          await msg.save();

          const senderSocket = users[msg.senderId];
          if (senderSocket) {
            io.to(senderSocket).emit("message:delivered", { messageId });
          }
        }
      } catch (err) {
        console.error("❌ Delivery Update Error:", err);
      }
    });

    // --- Message Read ---
    socket.on("message:read", async ({ messageId }) => {
      try {
        const msg = await Message.findById(messageId);
        if (msg) {
          msg.read = true;
          await msg.save();

          const senderSocket = users[msg.senderId];
          if (senderSocket) {
            io.to(senderSocket).emit("message:read", { messageId });
          }
        }
      } catch (err) {
        console.error("❌ Read Update Error:", err);
      }
    });

    // --- Chat History ---
    socket.on("getHistory", async ({ user1, user2 }) => {
      try {
        const history = await Message.find({
          $or: [
            { senderId: user1, receiverId: user2 },
            { senderId: user2, receiverId: user1 }
          ]
        }).sort({ timestamp: 1 });

        socket.emit("chatHistory", history);
      } catch (err) {
        console.error("❌ History Fetch Error:", err);
      }
    });

    // --- Disconnect ---
    socket.on("disconnect", () => {
      console.log("❌ Client disconnected:", socket.id);
      for (const [userId, id] of Object.entries(users)) {
        if (id === socket.id) {
          delete users[userId];
          console.log("👋 User disconnected:", userId);
          break;
        }
      }
      io.emit("onlineUsers", Object.keys(users));
    });
  });
};
