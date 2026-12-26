
require("dotenv").config();

const express = require("express");
const http = require("http");
const cors = require("cors");
const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");

const connectDB = require("./config/db");
const User = require("./models/User");
const Message = require("./models/Message");

const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);

app.use(cors({
  origin: process.env.CLIENT_URL,
}));

app.use(express.json());

const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_URL,
    methods: ["GET", "POST"],
  },
});

// API routes
app.get("/", (req, res) => {
  res.send("Real-Time Chat API is running!");
});

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/messages", require("./routes/messageRoutes"));

// Socket authentication
io.use((socket, next) => {
  try {
    const token = socket.handshake.auth.token;

    if (!token) {
      return next(new Error("Authentication token required"));
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    socket.userId = decoded.id;

    next();
  } catch (error) {
    next(new Error("Invalid authentication token"));
  }
});

// Online users
const onlineUsers = new Map();

io.on("connection", async (socket) => {
  const userId = socket.userId;

  try {
    await User.findByIdAndUpdate(userId, { isOnline: true });

    onlineUsers.set(userId, socket.id);

    io.emit("user_status", {
      userId,
      isOnline: true,
    });

    console.log("User connected:", userId);

    // Send private message
    socket.on("private_message", async (data) => {
      try {
        const { receiverId, text } = data || {};

        if (
          !mongoose.Types.ObjectId.isValid(receiverId) ||
          typeof text !== "string" ||
          !text.trim()
        ) {
          return socket.emit("message_error", {
            message: "Invalid message details",
          });
        }

        if (receiverId === userId) {
          return socket.emit("message_error", {
            message: "You cannot message yourself",
          });
        }

        const receiver = await User.findById(receiverId);

        if (!receiver) {
          return socket.emit("message_error", {
            message: "Receiver not found",
          });
        }

        const message = await Message.create({
          sender: userId,
          receiver: receiverId,
          text: text.trim(),
        });

        const messageData = {
          _id: message._id,
          sender: message.sender,
          receiver: message.receiver,
          text: message.text,
          createdAt: message.createdAt,
        };

        socket.emit("receive_message", messageData);

        const receiverSocketId = onlineUsers.get(receiverId);

        if (receiverSocketId) {
          io.to(receiverSocketId).emit(
            "receive_message",
            messageData
          );
        }
      } catch (error) {
        socket.emit("message_error", {
          message: "Message could not be sent",
        });
      }
    });

    socket.on("disconnect", async () => {
      if (onlineUsers.get(userId) === socket.id) {
        onlineUsers.delete(userId);

        await User.findByIdAndUpdate(userId, {
          isOnline: false,
        });

        io.emit("user_status", {
          userId,
          isOnline: false,
        });
      }

      console.log("User disconnected:", userId);
    });
  } catch (error) {
    socket.disconnect(true);
  }
});

// Start server
const startServer = async () => {
  try {
    await connectDB();

    const PORT = process.env.PORT || 5000;

    server.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
