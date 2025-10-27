const express = require('express');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');
const sequelize = require('./database');
const Message = require('./models/Message');

require('dotenv').config();

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });

const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Connect to DB
sequelize.authenticate()
  .then(() => console.log('✅ PostgreSQL Connected'))
  .catch(err => console.error('❌ DB Error:', err));

sequelize.sync();

// REST APIs
app.get('/messages', async (req, res) => {
  const messages = await Message.findAll({ order: [['createdAt', 'ASC']] });
  res.json(messages);
});

// Socket.IO
io.on('connection', socket => {
  console.log('New client connected:', socket.id);

  socket.on('sendMessage', async (data) => {
    const message = await Message.create({ text: data.text, sender: data.sender });
    io.emit('receiveMessage', message); // Broadcast to all clients
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

server.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
