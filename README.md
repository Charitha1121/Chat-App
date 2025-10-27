# 💬 Real-Time Chat Application (React + Node.js + Socket.io)

## 📘 Introduction
This project is a real-time chat application built using **React (Frontend)** and **Node.js with Socket.io (Backend)**. It allows multiple users to connect and exchange instant messages in real time using WebSockets. The app provides a simple, responsive, and modern interface for smooth chatting.

---

## 📄 Abstract
The real-time chat application demonstrates how client–server communication can be efficiently achieved using **WebSocket technology**. Unlike traditional HTTP requests, WebSockets establish a persistent, bi-directional connection that allows messages to be exchanged instantly between clients without page reloads.  
This project aims to create a lightweight yet powerful platform that enables instant text communication with minimal latency.

---

## 🧰 Tools Used
| Category | Tools |
|-----------|-------|
| **Frontend** | React, Socket.io Client, Vite |
| **Backend** | Node.js, Express, Socket.io, Mongodb Atlas|
| **Styling** | CSS / TailwindCSS |
| **Version Control** | Git & GitHub |
| **Runtime Environment** | Node.js |
| **Package Manager** | npm or yarn |

---

## ⚙️ Steps Involved in Building the Project

### 🖥️ 1. Frontend Setup (React)
1. Initialize React project  
   ```bash
   npm create vite@latest chat-app-frontend --template react
   cd chat-app-frontend
   npm install
### ⚙️ 2. Backend Setup (Node.js + Socket.io)
1. Initialize backend
   mkdir chat-app-backend
   cd chat-app-backend
   npm init -y
   npm install express socket.io cors
### 💬 3. Connect Frontend and Backend

The React frontend uses the socket.io-client package to connect to http://localhost:5000.

Messages sent from one user are broadcast to all connected users instantly.

### ✅ Conclusion

This project successfully implements a real-time chat system using React and Socket.io, demonstrating the potential of WebSocket-based communication.
It can be extended to include:
User authentication
Private/group chats
Voice/video call integration
Message storage using MongoDB
This chat app showcases the fundamentals of modern web communication and event-driven architecture.
### 🚀 Run Instructions
# In one terminal
cd chat-app-backend
node server.js

# In another terminal
cd chat-app-frontend
npm run dev

### 🧑‍💻 Author
BODDUPALLY CHARITHA
