// sockets/chat.js
const users = {}; // Store connected users: { userId: socketId }

module.exports = (io) => {
  io.on('connection', (socket) => {
    console.log('New client connected:', socket.id);

    // Listen for new user joining
    socket.on('join', (userId) => {
      users[userId] = socket.id;
      console.log('User joined:', userId);
      io.emit('onlineUsers', Object.keys(users)); // broadcast online users
    });

    // Listen for sending a private message
    // msg = { senderId, receiverId, text }
    socket.on('message', (msg) => {
      console.log('Message:', msg);
      const receiverSocket = users[msg.receiverId];

      if (receiverSocket) {
        io.to(receiverSocket).emit('message', msg); // private message
      }

      // Optional: also send to sender to confirm
      socket.emit('message', msg);
    });

    // Handle disconnection
    socket.on('disconnect', () => {
      console.log('Client disconnected:', socket.id);
      
      // Remove user from users list
      for (const [userId, id] of Object.entries(users)) {
        if (id === socket.id) {
          delete users[userId];
          console.log('User disconnected:', userId);
          break;
        }
      }
      io.emit('onlineUsers', Object.keys(users));
    });
  });
};
