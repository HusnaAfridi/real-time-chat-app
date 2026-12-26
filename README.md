# 💬 Real-Time Chat Application

### Connect. Chat. Communicate. In Real Time.

A modern real-time chat application built with **Node.js, Express.js, MongoDB, React, and Socket.IO**. Users can create accounts, log in securely, see who is online, and exchange private messages instantly.

## ✨ Features

- 🔐 User Registration & Login
- 🔒 Password Hashing with bcrypt
- 🔑 JWT Authentication
- 👥 View Registered Users
- 🟢 Real-Time Online/Offline Status
- 💬 Instant Private Messaging
- ⚡ Real-Time Communication with Socket.IO
- 🕒 Message Timestamps
- 📱 Responsive User Interface
- 🚪 Secure Logout

## 🛠️ Tech Stack

| Frontend | Backend | Database & Tools |
|---|---|---|
| React.js | Node.js | MongoDB |
| CSS | Express.js | Mongoose |
| Axios | Socket.IO | JWT |
| React Router | bcryptjs | Thunder Client |

## 📁 Project Structure

```text
real-time-chat-app/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env
│   ├── .gitignore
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
│   ├── .gitignore
│   └── package.json
│
└── .gitignore
```

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/HusnaAfridi/real-time-chat-app.git
```

### 2. Backend Setup

```bash
cd real-time-chat-app/backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/real_time_chat
JWT_SECRET=your_secure_random_secret
CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd real-time-chat-app/frontend
npm install
npm run dev
```

Open the frontend in your browser:

`http://localhost:5173`

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/users` | Get all users |
| GET | `/api/messages/:userId` | Get conversation messages |

## ⚡ Real-Time Communication

Socket.IO powers instant private messaging and online/offline status updates without refreshing the page.

## 🔐 Security

- Passwords are hashed using bcryptjs.
- JWT protects private API routes.
- Environment variables protect sensitive configuration.
- Authenticated users can access protected resources.

## 🔮 Future Improvements

- Typing Indicators
- Image and File Sharing
- Group Conversations
- Message Read Receipts
- Push Notifications

## 👩‍💻 About the Developer

**Husna Afridi**

Aspiring Node.js Backend Developer passionate about building practical web applications and improving backend development skills.

- GitHub: [HusnaAfridi](https://github.com/HusnaAfridi)
- Project Repository: [Real-Time Chat Application](https://github.com/HusnaAfridi/real-time-chat-app)

---

⭐ If you like this project, consider giving it a star!

**Built with ❤️ using the MERN Stack and Socket.IO.**
