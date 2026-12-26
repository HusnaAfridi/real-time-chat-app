# 💬 Real-Time Chat Application

### Connect. Chat. Communicate. In Real Time.

A modern full-stack private messaging application built with **React.js, Node.js, Express.js, MongoDB, and Socket.IO**.

Create an account, discover other users, see who's online, and exchange messages instantly — all through a clean and responsive interface.

<p align="center">

  ![React](https://img.shields.io/badge/React-2026-blue?logo=react)
  ![Node.js](https://img.shields.io/badge/Node.js-Backend-green?logo=node.js)
  ![Express](https://img.shields.io/badge/Express.js-Framework-black?logo=express)
  ![MongoDB](https://img.shields.io/badge/MongoDB-Database-green?logo=mongodb)
  ![Socket.IO](https://img.shields.io/badge/Socket.IO-Realtime-black?logo=socket.io)

</p>

---

## ✨ Features

| Feature | Description |
|---|---|
| 🔐 Authentication | Secure user registration and login |
| 🛡️ Password Security | Password hashing with bcrypt |
| 🎫 JWT Authentication | Secure token-based authentication |
| 💬 Private Messaging | Send and receive messages instantly |
| ⚡ Real-Time Communication | Powered by Socket.IO |
| 🟢 Online Status | See who's online or offline |
| 💾 Message Storage | Store conversations in MongoDB |
| 📜 Chat History | Load previous conversations |
| 📱 Responsive UI | Chat interface for different screen sizes |

## 🛠️ Tech Stack

**Frontend**
- React.js
- Vite
- React Router DOM
- Axios
- Socket.IO Client
- CSS3

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- Socket.IO
- JSON Web Token (JWT)
- bcryptjs

## 📂 Project Structure

```text
real-time-chat-app/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── index.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
│   └── package.json
│
└── README.md
```

## 🚀 Getting Started

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/HusnaAfridi/real-time-chat-app.git
cd real-time-chat-app
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/real_time_chat
JWT_SECRET=your_secure_random_secret
CLIENT_URL=http://localhost:5173
```

Start the backend server:

```bash
npm run dev
```

### 3. Setup Frontend

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local development URL:

`http://localhost:5173`

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Create an account |
| POST | `/api/auth/login` | Authenticate user |
| GET | `/api/users` | Fetch other users |
| GET | `/api/messages/:userId` | Retrieve chat history |

**Note:** Protected routes require JWT authentication.

## ⚡ Real-Time Features

Socket.IO handles real-time communication between connected users.

- Instant private message delivery.
- Online and offline status updates.
- Live communication without refreshing the page.

## 🔒 Security

- Passwords are hashed using bcryptjs.
- JWT protects authenticated routes.
- Sensitive configuration is stored in environment variables.
- `.env` is excluded from Git.

## 🌱 Future Enhancements

- 📎 Image and file sharing
- 👥 Group conversations
- ✍️ Typing indicators
- ✓ Message read receipts
- 🔔 Push notifications

## 👩‍💻 About the Developer

**Husna Afridi**

Aspiring Node.js Backend Developer | Full-Stack Development Learner

[![GitHub](https://img.shields.io/badge/GitHub-HusnaAfridi-black?logo=github)](https://github.com/HusnaAfridi)

---

<p align="center">
  <b>Built with ❤️ and a passion for learning and creating.</b>
</p>

<p align="center">
  ⭐ If you like this project, consider giving it a star!
</p>