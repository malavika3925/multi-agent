import { useState, useEffect } from "react";
import { FaPlus, FaTrash, FaSearch, FaComments } from "react-icons/fa";

function Sidebar({ history, onNewChat, onSelect }) {
  const [search, setSearch] = useState("");
  const [filteredChats, setFilteredChats] = useState(history);

  useEffect(() => {
    if (!search.trim()) {
      setFilteredChats(history);
    } else {
      const filtered = history.filter((chat) =>
        chat.title.toLowerCase().includes(search.toLowerCase())
      );
      setFilteredChats(filtered);
    }
  }, [search, history]);

  const clearHistory = () => {
    if (!window.confirm("Are you sure you want to clear all chat history?")) {
      return;
    }

    localStorage.removeItem("chatHistory");
    localStorage.removeItem("currentChat");

    window.location.reload();
  };

  return (
    <div
      style={{
        width: "280px",
        background: "#111827",
        color: "white",
        display: "flex",
        flexDirection: "column",
        padding: "20px",
        overflowY: "auto",
      }}
    >
      {/* New Chat */}

      <button
        onClick={onNewChat}
        style={{
          background: "#2563eb",
          color: "white",
          border: "none",
          padding: "12px",
          borderRadius: "10px",
          cursor: "pointer",
          marginBottom: "20px",
          fontSize: "15px",
        }}
      >
        <FaPlus /> New Chat
      </button>

      {/* Search */}

      <div
        style={{
          display: "flex",
          alignItems: "center",
          background: "#1f2937",
          borderRadius: "8px",
          padding: "8px",
          marginBottom: "20px",
        }}
      >
        <FaSearch />

        <input
          type="text"
          placeholder="Search chats..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            marginLeft: "10px",
            flex: 1,
            border: "none",
            outline: "none",
            background: "transparent",
            color: "white",
          }}
        />
      </div>

      <h3
        style={{
          marginBottom: "10px",
        }}
      >
        <FaComments /> Chat History
      </h3>

      {filteredChats.length === 0 ? (
        <p
          style={{
            color: "#9ca3af",
          }}
        >
          No previous chats
        </p>
      ) : (
        filteredChats.map((chat, index) => (
          <div
            key={index}
            onClick={() => onSelect(chat.messages)}
            style={{
              background: "#1f2937",
              padding: "12px",
              borderRadius: "10px",
              cursor: "pointer",
              marginBottom: "10px",
              transition: ".2s",
            }}
          >
            {chat.title}
          </div>
        ))
      )}

      <button
        onClick={clearHistory}
        style={{
          marginTop: "auto",
          background: "#dc2626",
          color: "white",
          border: "none",
          padding: "12px",
          borderRadius: "10px",
          cursor: "pointer",
        }}
      >
        <FaTrash /> Clear History
      </button>
    </div>
  );
}

export default Sidebar;