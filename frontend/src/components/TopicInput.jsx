import { useState } from "react";

function TopicInput({ onSearch, onGeneratePPT, loading }) {
  const [input, setInput] = useState("");

  const handleSearch = () => {
    if (!input.trim()) return;
    onSearch(input);
  };

  const handlePPT = () => {
    if (!input.trim()) return;
    onGeneratePPT(input);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !loading) {
      handleSearch();
    }
  };

  return (
    <div
      style={{
        background: "#1e293b",
        padding: "20px",
        borderRadius: "12px",
        marginBottom: "20px",
      }}
    >
      <h2
        style={{
          color: "white",
          marginBottom: "15px",
        }}
      >
        Multi-Agent AI Research Assistant
      </h2>

      <textarea
        rows={4}
        placeholder="Ask anything or enter a topic for PPT..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        style={{
          width: "100%",
          padding: "12px",
          borderRadius: "8px",
          border: "1px solid #475569",
          background: "#0f172a",
          color: "white",
          resize: "vertical",
          outline: "none",
          fontSize: "16px",
          boxSizing: "border-box",
        }}
      />

      <div
        style={{
          display: "flex",
          gap: "12px",
          marginTop: "15px",
        }}
      >
        <button
          onClick={handleSearch}
          disabled={loading}
          style={{
            padding: "12px 24px",
            border: "none",
            borderRadius: "8px",
            background: "#2563eb",
            color: "white",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          {loading ? "Thinking..." : "Ask AI"}
        </button>

        <button
          onClick={handlePPT}
          disabled={loading}
          style={{
            padding: "12px 24px",
            border: "none",
            borderRadius: "8px",
            background: "#16a34a",
            color: "white",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          📊 Generate PPT
        </button>
      </div>
    </div>
  );
}

export default TopicInput;