import { useState, useEffect } from "react";
import {
  getRequests,
  approveRequest,
  declineRequest,
} from "../../services/adminService";

const Requests = () => {
  const [requests, setRequests] = useState([]);
  const [feedback, setFeedback] = useState(""); // success/info message after action

  useEffect(() => {
    getRequests().then(setRequests);
  }, []);

  const handleApprove = async (req) => {
    const result = await approveRequest(req);
    setRequests((prev) => prev.filter((r) => r.id !== req.id));
    setFeedback(result?.message || "Request approved.");
    // Clear feedback after 4 seconds
    setTimeout(() => setFeedback(""), 4000);
  };

  const handleDecline = async (req) => {
    await declineRequest(req);
    setRequests((prev) => prev.filter((r) => r.id !== req.id));
    setFeedback("Request declined and removed.");
    setTimeout(() => setFeedback(""), 4000);
  };

  // Icon per request type
  const typeIcon = (type) => {
    if (type === "Volunteer Registration") return "🙋";
    if (type === "Camp Registration") return "🏕️";
    return "📦";
  };

  return (
    <div>
      <h2>Pending Requests</h2>

      {/* Feedback message */}
      {feedback && <p style={styles.feedback}>{feedback}</p>}

      {requests.length === 0 && !feedback && (
        <p style={{ color: "#888" }}>No pending requests.</p>
      )}

      {requests.map((req) => (
        <div key={req.id} style={styles.card}>
          <div style={styles.cardHeader}>
            <span style={styles.typeTag}>
              {typeIcon(req.type)} {req.type}
            </span>
          </div>

          <p style={styles.line}>
            <strong>Name:</strong> {req.name}
          </p>
          <p style={styles.line}>
            <strong>Details:</strong> {req.details}
          </p>

          <div style={styles.actions}>
            <button style={styles.approve} onClick={() => handleApprove(req)}>
              ✅ Approve
            </button>
            <button style={styles.reject} onClick={() => handleDecline(req)}>
              ❌ Decline
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

const styles = {
  card: {
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "10px",
    marginBottom: "15px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    borderLeft: "4px solid #2f3e46",
  },
  cardHeader: {
    marginBottom: "10px",
  },
  typeTag: {
    display: "inline-block",
    backgroundColor: "#e8f0f4",
    color: "#2f3e46",
    padding: "3px 10px",
    borderRadius: "12px",
    fontSize: "13px",
    fontWeight: "600",
  },
  line: {
    margin: "4px 0",
    fontSize: "14px",
    color: "#333",
  },
  actions: {
    marginTop: "14px",
    display: "flex",
    gap: "10px",
  },
  approve: {
    padding: "8px 16px",
    backgroundColor: "#b6d7a8",
    border: "none",
    cursor: "pointer",
    borderRadius: "6px",
    fontWeight: "600",
    fontSize: "13px",
  },
  reject: {
    padding: "8px 16px",
    backgroundColor: "#e6b8af",
    border: "none",
    cursor: "pointer",
    borderRadius: "6px",
    fontWeight: "600",
    fontSize: "13px",
  },
  feedback: {
    backgroundColor: "#e8f5e9",
    color: "#2e7d32",
    padding: "10px 16px",
    borderRadius: "8px",
    marginBottom: "16px",
    fontWeight: "600",
    fontSize: "14px",
  },
};

export default Requests;
