import { useState, useEffect } from "react";
import { getRequests, approveRequest } from "../../services/adminService";

const BASE = "http://localhost:5000";

const Requests = () => {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    getRequests().then(setRequests);
  }, []);

  const handleApprove = async (req) => {
    await approveRequest(req);
    setRequests((prev) => prev.filter((r) => r.id !== req.id));
  };

  const handleDecline = async (req) => {
    await fetch(`${BASE}/requests/${req.id}/decline`, { method: "POST" });
    setRequests((prev) => prev.filter((r) => r.id !== req.id));
  };

  return (
    <div>
      <h2>Pending Requests</h2>
      {requests.length === 0 && <p>No pending requests</p>}
      {requests.map((req) => (
        <div key={req.id} style={styles.card}>
          <h4>{req.type}</h4>
          <p>
            <strong>Camp:</strong> {req.name}
          </p>
          <p>
            <strong>Details:</strong> {req.details}
          </p>
          <div style={styles.actions}>
            <button style={styles.approve} onClick={() => handleApprove(req)}>
              Approve
            </button>
            <button style={styles.reject} onClick={() => handleDecline(req)}>
              Decline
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
  },
  actions: { marginTop: "10px", display: "flex", gap: "10px" },
  approve: {
    padding: "8px 16px",
    backgroundColor: "#b6d7a8",
    border: "none",
    cursor: "pointer",
    borderRadius: "6px",
    fontWeight: "600",
  },
  reject: {
    padding: "8px 16px",
    backgroundColor: "#e6b8af",
    border: "none",
    cursor: "pointer",
    borderRadius: "6px",
    fontWeight: "600",
  },
};

export default Requests;
