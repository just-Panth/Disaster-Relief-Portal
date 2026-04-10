import { useState } from "react";
import { getRequests, approveRequest } from "../../services/adminService";

const Requests = () => {

  const [requests, setRequests] = useState(getRequests());

  const handleApprove = (req) => {
    approveRequest(req);

    // refresh UI
    setRequests(getRequests());
  };

  return (
    <div>
      <h2>Pending Requests</h2>

      {requests.length === 0 && <p>No pending requests</p>}

      {requests.map((req) => (
        <div key={req.id} style={styles.card}>
          <h4>{req.type}</h4>
          <p><strong>Name:</strong> {req.name}</p>
          <p>{req.details}</p>

          <div style={styles.actions}>
            <button
              style={styles.approve}
              onClick={() => handleApprove(req)}
            >
              Approve
            </button>

            <button style={styles.reject}>
              Reject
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
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
  },
  actions: {
    marginTop: "10px",
    display: "flex",
    gap: "10px"
  },
  approve: {
    padding: "8px 12px",
    backgroundColor: "#b6d7a8",
    border: "none",
    cursor: "pointer"
  },
  reject: {
    padding: "8px 12px",
    backgroundColor: "#e6b8af",
    border: "none",
    cursor: "pointer"
  }
};

export default Requests;
