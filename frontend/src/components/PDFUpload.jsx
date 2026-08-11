import { useState } from "react";
import axios from "axios";

function PDFUpload() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [uploaded, setUploaded] = useState(false);

  const uploadPDF = async () => {
    if (!file) {
      alert("Please select a PDF.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);

      const res = await axios.post(
        "http://127.0.0.1:8000/upload-pdf",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert(res.data.message);

      setUploaded(true);
    } catch (err) {
      console.error(err);
      alert("Failed to upload PDF.");
    }

    setLoading(false);
  };

  return (
    <div
      style={{
        background: "#1f2937",
        padding: "20px",
        borderRadius: "10px",
        marginBottom: "20px",
      }}
    >
      <h3 style={{ color: "white" }}>
        📄 Upload PDF
      </h3>

      <input
        type="file"
        accept=".pdf"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <button
        onClick={uploadPDF}
        disabled={loading}
        style={{
          marginLeft: "15px",
          padding: "8px 18px",
          cursor: "pointer",
        }}
      >
        {loading ? "Uploading..." : "Upload"}
      </button>

      {uploaded && (
        <p
          style={{
            color: "lightgreen",
            marginTop: "10px",
          }}
        >
          ✅ PDF uploaded successfully.
          <br />
          You can now ask questions about it.
        </p>
      )}
    </div>
  );
}

export default PDFUpload;