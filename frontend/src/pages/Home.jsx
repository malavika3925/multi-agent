import { useState, useEffect, useRef } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import TopicInput from "../components/TopicInput";
import LoadingSpinner from "../components/LoadingSpinner";
import Message from "../components/Message";
import PDFUpload from "../components/PDFUpload";
import ExportButtons from "../components/ExportButtons";
import AgentStatus from "../components/AgentStatus";

function Home() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [chatHistory, setChatHistory] = useState([]);
  const [currentTitle, setCurrentTitle] = useState("New Chat");
  const [status, setStatus] = useState([]);
  const bottomRef = useRef(null);

  useEffect(() => {
    const h = JSON.parse(localStorage.getItem("chatHistory") || "[]");
    const c = JSON.parse(localStorage.getItem("currentChat") || "[]");
    setChatHistory(h);
    setMessages(c);
  }, []);

  useEffect(() => {
    localStorage.setItem("chatHistory", JSON.stringify(chatHistory));
  }, [chatHistory]);

  useEffect(() => {
    localStorage.setItem("currentChat", JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, status]);

  const newChat = () => {
    if (messages.length) {
      setChatHistory(prev => [...prev, { title: currentTitle, messages }]);
    }
    setMessages([]);
    setStatus([]);
    setCurrentTitle("New Chat");
    localStorage.removeItem("currentChat");
  };

  const handleSearch = async (query) => {
    if (!query.trim()) return;
    setLoading(true);

    setMessages(prev => [
      ...prev,
      { sender: "user", text: query },
      { sender: "ai", text: "" }
    ]);

    const info = await fetch(
      `http://127.0.0.1:8000/chat?query=${encodeURIComponent(query)}`
    ).then(r => r.json());

    setStatus(info.status || []);

    const response = await fetch(
      `http://127.0.0.1:8000/stream?query=${encodeURIComponent(query)}`
    );

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let result = "";

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      result += decoder.decode(value);

      setMessages(prev => {
        const arr = [...prev];
        arr[arr.length - 1] = {
          sender: "ai",
          text: result + "▌",
          citations: info.citations || []
        };
        return arr;
      });
    }

    setMessages(prev => {
      const arr = [...prev];
      arr[arr.length - 1] = {
        sender: "ai",
        text: result,
        citations: info.citations || []
      };
      return arr;
    });

    setLoading(false);
  };

  const generatePPT = async (query) => {
    const res = await fetch(
      `http://127.0.0.1:8000/generate-ppt?query=${encodeURIComponent(query)}`
    );
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "AI_Presentation.pptx";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <Navbar />
      <div style={{ display: "flex", height: "calc(100vh - 70px)" }}>
        <Sidebar
          history={chatHistory}
          onNewChat={newChat}
          onSelect={(msgs) => setMessages(msgs)}
        />

        <div style={{ flex: 1, padding: 20, overflowY: "auto" }}>
          <PDFUpload />
          <TopicInput
            onSearch={handleSearch}
            onGeneratePPT={generatePPT}
            loading={loading}
          />
          <ExportButtons messages={messages} />

          {messages.map((m, i) => (
            <Message
              key={i}
              sender={m.sender}
              text={m.text}
              citations={m.citations}
            />
          ))}

          {loading && <LoadingSpinner />}
          <AgentStatus status={status} />
          <div ref={bottomRef}></div>
        </div>
      </div>
    </>
  );
}

export default Home;
