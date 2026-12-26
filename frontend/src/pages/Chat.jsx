
import { useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";
import { useAuth } from "../context/AuthContext";
import API from "../services/api";

const SOCKET_URL = "http://localhost:5000";

function Chat() {
  const { user, logout } = useAuth();

  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const socketRef = useRef(null);
  const selectedUserRef = useRef(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    selectedUserRef.current = selectedUser;
  }, [selectedUser]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await API.get("/users");
        setUsers(response.data);
      } catch (error) {
        setError("Unable to load users");
      }
    };

    fetchUsers();
  }, []);

  useEffect(() => {
    const socket = io(SOCKET_URL, {
      auth: {
        token: localStorage.getItem("token"),
      },
    });

    socketRef.current = socket;

    socket.on("receive_message", (newMessage) => {
      const activeUser = selectedUserRef.current;

      if (
        activeUser &&
        (
          String(newMessage.sender) === String(activeUser._id) ||
          String(newMessage.receiver) === String(activeUser._id)
        )
      ) {
        setMessages((previous) => {
          if (previous.some((item) => item._id === newMessage._id)) {
            return previous;
          }

          return [...previous, newMessage];
        });
      }
    });

    socket.on("user_status", ({ userId, isOnline }) => {
      setUsers((previous) =>
        previous.map((item) =>
          item._id === userId ? { ...item, isOnline } : item
        )
      );
    });

    socket.on("message_error", (data) => {
      setError(data.message);
    });

    socket.on("connect_error", () => {
      setError("Chat connection failed. Please check your server.");
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  useEffect(() => {
    const fetchMessages = async () => {
      if (!selectedUser) {
        setMessages([]);
        return;
      }

      try {
        setError("");

        const response = await API.get(
          `/messages/${selectedUser._id}`
        );

        setMessages(response.data);
      } catch (error) {
        setError("Unable to load chat history");
      }
    };

    fetchMessages();
  }, [selectedUser]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = (e) => {
    e.preventDefault();

    if (!message.trim() || !selectedUser) return;

    setError("");

    socketRef.current.emit("private_message", {
      receiverId: selectedUser._id,
      text: message.trim(),
    });

    setMessage("");
  };

  const handleLogout = () => {
    socketRef.current?.disconnect();
    logout();
  };

  return (
    <div className="chat-container">
      <aside className="sidebar">
        <div className="sidebar-header">
          <div>
            <h2>ChatApp</h2>
            <p>{user?.username}</p>
          </div>

          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>

        <h3 className="users-heading">People</h3>

        <div className="users-list">
          {users.map((item) => (
            <button
              key={item._id}
              className={`user-item ${
                selectedUser?._id === item._id ? "active" : ""
              }`}
              onClick={() => setSelectedUser(item)}
            >
              <div className="avatar">
                {item.username.charAt(0).toUpperCase()}
              </div>

              <div className="user-info">
                <strong>{item.username}</strong>
                <span>
                  {item.isOnline ? "Online" : "Offline"}
                </span>
              </div>

              <span
                className={`status-dot ${
                  item.isOnline ? "online" : ""
                }`}
              />
            </button>
          ))}

          {users.length === 0 && (
            <p className="empty-users">
              No other users yet. Create another account to chat.
            </p>
          )}
        </div>
      </aside>

      <main className="chat-main">
        {selectedUser ? (
          <>
            <header className="chat-header">
              <div className="avatar">
                {selectedUser.username.charAt(0).toUpperCase()}
              </div>

              <div>
                <h3>{selectedUser.username}</h3>
                <span>
                  {selectedUser.isOnline ? "Online" : "Offline"}
                </span>
              </div>
            </header>

            {error && <p className="chat-error">{error}</p>}

            <div className="messages-area">
              {messages.map((item) => {
                const isMine =
                  String(item.sender) === String(user._id);

                return (
                  <div
                    key={item._id}
                    className={`message-row ${
                      isMine ? "sent" : "received"
                    }`}
                  >
                    <div className="message-bubble">
                      <p>{item.text}</p>
                      <small>
                        {new Date(item.createdAt).toLocaleTimeString(
                          [],
                          { hour: "2-digit", minute: "2-digit" }
                        )}
                      </small>
                    </div>
                  </div>
                );
              })}

              <div ref={bottomRef} />
            </div>

            <form className="message-form" onSubmit={sendMessage}>
              <input
                type="text"
                placeholder="Type your message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />

              <button type="submit">Send</button>
            </form>
          </>
        ) : (
          <div className="welcome-screen">
            <h1>Welcome to ChatApp</h1>
            <p>Select a person to start chatting.</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default Chat;
