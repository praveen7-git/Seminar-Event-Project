import { useParams, useNavigate } from "react-router-dom";
import seminars from "../data/seminars";

function SeminarDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const s = seminars.find((x) => x.id === parseInt(id));

  // 🛑 If seminar not found
  if (!s) {
    return <h2>Seminar not found</h2>;
  }

  const available = s.capacity - s.registeredCount;

  // ✅ Register function
  const handleRegister = () => {
    const user = localStorage.getItem("user");

    if (!user) {
      alert("Please login first 🔐");
      navigate("/login");
    } else {
      alert("Registered Successfully ✅");

      // 👉 Optional: redirect to My Events
      navigate("/my");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>{s.title}</h1>

      <div style={card}>
        <h3>Description</h3>
        <p>{s.description}</p>
      </div>

      <div style={card}>
        <h3>Speaker Details</h3>
        <p>Main: {s.speakerName}</p>
        <p>Guest: {s.guestName || "N/A"}</p>
      </div>

      <div style={card}>
        <h3>Timing</h3>
        <p>{s.date}</p>
        <p>{s.startTime} - {s.endTime}</p>
      </div>

      <div style={card}>
        <h3>Location</h3>
        <p>{s.venue}</p>
        <p>{s.location}</p>
      </div>

      <div style={card}>
        <h3>Seats</h3>
        <p>Capacity: {s.capacity}</p>
        <p style={{ color: available > 0 ? "green" : "red" }}>
          {available > 0 ? `${available} Available` : "Full"}
        </p>
      </div>

      <div style={card}>
        <h3>Organizer</h3>
        <p>{s.organizer}</p>
        <p>{s.contactEmail}</p>
      </div>

      {/* ✅ REGISTER BUTTON */}
      <button
        onClick={handleRegister}
        disabled={available === 0}
        style={{
          padding: "12px",
          background: available > 0 ? "black" : "gray",
          color: "white",
          border: "none",
          width: "100%",
          marginTop: "20px",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        {available > 0 ? "Register Now" : "Full"}
      </button>
    </div>
  );
}

// 🎨 Card Style
const card = {
  border: "1px solid #ddd",
  padding: "15px",
  marginTop: "10px",
  borderRadius: "8px",
  background: "#fafafa",
};

export default SeminarDetails;