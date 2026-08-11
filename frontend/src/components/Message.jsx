import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { FaRobot, FaUser, FaLink } from "react-icons/fa";

function Message({ sender, text, citations }) {
  const isUser = sender === "user";

  return (
    <div
      style={{
        display: "flex",
        justifyContent: isUser ? "flex-end" : "flex-start",
        marginBottom: "20px",
      }}
    >
      {!isUser && (
        <FaRobot
          size={28}
          style={{
            marginRight: "10px",
            marginTop: "10px",
            color: "#3b82f6",
          }}
        />
      )}

      <div
        style={{
          background: isUser ? "#2563eb" : "#1f2937",
          color: "white",
          padding: "16px",
          borderRadius: "15px",
          maxWidth: "80%",
          lineHeight: "1.7",
        }}
      >
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
          {text}
        </ReactMarkdown>

        {!isUser &&
          citations &&
          citations.length > 0 && (
            <>
              <hr
                style={{
                  marginTop: "15px",
                  borderColor: "#374151",
                }}
              />

              <h4>📚 Sources</h4>

              {citations.map((link, index) => (
                <div key={index}>
                  <FaLink />{" "}
                  <a
                    href={link}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      color: "#60a5fa",
                      wordBreak: "break-all",
                    }}
                  >
                    {link}
                  </a>
                </div>
              ))}
            </>
          )}
      </div>

      {isUser && (
        <FaUser
          size={28}
          style={{
            marginLeft: "10px",
            marginTop: "10px",
            color: "#2563eb",
          }}
        />
      )}
    </div>
  );
}

export default Message;