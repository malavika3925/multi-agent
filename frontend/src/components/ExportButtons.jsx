import jsPDF from "jspdf";
import {
  FaFilePdf,
  FaFileAlt,
  FaCopy
} from "react-icons/fa";

function ExportButtons({ messages }) {

  if (messages.length === 0)
    return null;

  // Export TXT
  const exportTXT = () => {

    let content = "";

    messages.forEach((msg) => {

      content += `${msg.sender.toUpperCase()}\n`;
      content += `${msg.text}\n\n`;

    });

    const blob = new Blob(
      [content],
      { type: "text/plain" }
    );

    const link = document.createElement("a");

    link.href = URL.createObjectURL(blob);

    link.download = "chat.txt";

    link.click();

    URL.revokeObjectURL(link.href);
  };

  // Export PDF
  const exportPDF = () => {

    const pdf = new jsPDF();

    let y = 20;

    pdf.setFontSize(18);
    pdf.text("Multi-Agent AI Chat", 10, y);

    y += 15;

    messages.forEach((msg) => {

      pdf.setFontSize(12);

      pdf.setFont(undefined, "bold");

      pdf.text(
        msg.sender.toUpperCase(),
        10,
        y
      );

      y += 7;

      pdf.setFont(undefined, "normal");

      const lines = pdf.splitTextToSize(
        msg.text,
        180
      );

      pdf.text(lines, 10, y);

      y += lines.length * 7 + 10;

      if (y > 270) {

        pdf.addPage();

        y = 20;

      }

    });

    pdf.save("MultiAgentChat.pdf");
  };

  // Copy Conversation
  const copyChat = async () => {

    let content = "";

    messages.forEach((msg) => {

      content += `${msg.sender.toUpperCase()}\n`;
      content += `${msg.text}\n\n`;

    });

    await navigator.clipboard.writeText(content);

    alert("✅ Conversation copied to clipboard!");
  };

  return (

    <div
      style={{
        display: "flex",
        gap: "15px",
        marginTop: "20px",
        marginBottom: "20px",
      }}
    >

      <button
        onClick={exportTXT}
        style={buttonStyle}
      >
        <FaFileAlt />
        TXT
      </button>

      <button
        onClick={exportPDF}
        style={buttonStyle}
      >
        <FaFilePdf />
        PDF
      </button>

      <button
        onClick={copyChat}
        style={buttonStyle}
      >
        <FaCopy />
        Copy
      </button>

    </div>

  );
}

const buttonStyle = {

  display: "flex",

  alignItems: "center",

  gap: "8px",

  padding: "10px 16px",

  border: "none",

  borderRadius: "8px",

  cursor: "pointer",

  background: "#2563eb",

  color: "white",

  fontSize: "14px",

  fontWeight: "bold",

};

export default ExportButtons;