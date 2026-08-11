function LoadingSpinner() {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "12px",
        padding: "15px",
        color: "#9ca3af",
        fontSize: "16px",
      }}
    >
      <div
        style={{
          width: "16px",
          height: "16px",
          border: "3px solid #2563eb",
          borderTop: "3px solid transparent",
          borderRadius: "50%",
          animation: "spin 1s linear infinite",
        }}
      />

      <span>AI is thinking...</span>

      <style>
        {`
          @keyframes spin {
            0%{
              transform:rotate(0deg);
            }

            100%{
              transform:rotate(360deg);
            }
          }
        `}
      </style>
    </div>
  );
}

export default LoadingSpinner;