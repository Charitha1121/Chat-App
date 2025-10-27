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
