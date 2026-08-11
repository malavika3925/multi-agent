import { FaRobot } from "react-icons/fa";

function Navbar() {
  return (
    <div
      style={{
        background: "#111827",
        color: "white",
        padding: "18px 30px",
        display: "flex",
        alignItems: "center",
        gap: "15px",
        fontSize: "22px",
        fontWeight: "bold",
        boxShadow: "0 2px 10px rgba(0,0,0,0.3)",
      }}
    >
      <FaRobot size={28} />
      Multi-Agent AI Research Assistant
    </div>
  );
}

export default Navbar;