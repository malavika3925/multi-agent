import {
  FaCheckCircle,
  FaRobot,
  FaCode,
  FaFilePdf,
  FaSearch,
  FaCompressAlt,
  FaBook
} from "react-icons/fa";

function getIcon(step) {

  step = step.toLowerCase();

  if (step.includes("supervisor"))
    return <FaRobot color="#3b82f6" />;

  if (step.includes("research"))
    return <FaSearch color="#22c55e" />;

  if (step.includes("code"))
    return <FaCode color="#f59e0b" />;

  if (step.includes("pdf"))
    return <FaFilePdf color="#ef4444" />;

  if (step.includes("summary"))
    return <FaCompressAlt color="#8b5cf6" />;

  if (step.includes("citation"))
    return <FaBook color="#06b6d4" />;

  return <FaCheckCircle color="#22c55e" />;
}

function AgentStatus({ status }) {

  if (!status || status.length === 0)
    return null;

  return (

    <div
      style={{
        marginTop: "25px",
        background: "#1f2937",
        padding: "20px",
        borderRadius: "12px",
        color: "white",
        boxShadow: "0 4px 10px rgba(0,0,0,.2)"
      }}
    >

      <h3
        style={{
          marginBottom: "15px"
        }}
      >
        ⚙️ Agent Execution
      </h3>

      {status.map((step, index) => (

        <div
          key={index}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            padding: "10px 0",
            borderBottom:
              index !== status.length - 1
                ? "1px solid #374151"
                : "none"
          }}
        >

          {getIcon(step)}

          <span
            style={{
              flex: 1
            }}
          >
            {step}
          </span>

          <FaCheckCircle color="#22c55e" />

        </div>

      ))}

    </div>

  );

}

export default AgentStatus;