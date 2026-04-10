import { useState } from "react";

const RequestResourceModal = ({ onClose }) => {
  const [form, setForm] = useState({
    resourceId: "",
    amount: "",
    campId: "",
    urgency: "emergency"
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    // FOUNDATION ONLY (backend later)
    console.log("Resource Request Sent:", form);
    onClose();
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <h3 style={styles.title}>Request Resources</h3>

        <input
          name="resourceId"
          placeholder="Resource ID"
          value={form.resourceId}
          onChange={handleChange}
          style={styles.input}
        />

        <input
          name="amount"
          type="number"
          placeholder="Amount Required"
          value={form.amount}
          onChange={handleChange}
          style={styles.input}
        />

        <input
          name="campId"
          placeholder="Relief Camp ID"
          value={form.campId}
          onChange={handleChange}
          style={styles.input}
        />

        <div style={styles.urgencyBox}>
          <p style={styles.label}>Necessity</p>
          <label>
            <input
              type="radio"
              name="urgency"
              value="emergency"
              checked={form.urgency === "emergency"}
              onChange={handleChange}
            />
            Emergency
          </label>

          <label>
            <input
              type="radio"
              name="urgency"
              value="urgent"
              checked={form.urgency === "urgent"}
              onChange={handleChange}
            />
            Urgent
          </label>

          <label>
            <input
              type="radio"
              name="urgency"
              value="normal"
              checked={form.urgency === "normal"}
              onChange={handleChange}
            />
            Normal
          </label>
        </div>

        <div style={styles.actions}>
          <button onClick={onClose} style={styles.cancel}>
            Cancel
          </button>
          <button onClick={handleSubmit} style={styles.submit}>
            Send Request
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  overlay: {
    position: "fixed",
    inset: 0,
    backgroundColor: "rgba(0,0,0,0.45)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000
  },
  modal: {
    backgroundColor: "#ffffff",
    padding: "24px",
    width: "360px",
    borderRadius: "12px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
    display: "flex",
    flexDirection: "column",
    gap: "12px"
  },
  title: {
    marginBottom: "8px",
    color: "#2f3e46",
    textAlign: "center"
  },
  input: {
    padding: "9px",
    fontSize: "14px"
  },
  urgencyBox: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
    fontSize: "13px",
    color: "#333"
  },
  label: {
    fontWeight: "600",
    marginBottom: "4px"
  },
  actions: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "10px",
    marginTop: "10px"
  },
  cancel: {
    padding: "8px 14px",
    border: "none",
    backgroundColor: "#ccc",
    cursor: "pointer",
    borderRadius: "6px"
  },
  submit: {
    padding: "8px 14px",
    border: "none",
    backgroundColor: "#cad2c5",
    color: "#1b2a2f",
    fontWeight: "600",
    cursor: "pointer",
    borderRadius: "6px"
  }
};

export default RequestResourceModal;