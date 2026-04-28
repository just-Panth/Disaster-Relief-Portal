import { useState, useEffect } from "react";

const BASE = "http://localhost:5000";

const RequestResourceModal = ({ onClose }) => {
  const [resources, setResources] = useState([]);
  const [camps, setCamps] = useState([]);
  const [form, setForm] = useState({
    resource_id: "",
    requested_quantity: "",
    camp_id: "",
    urgency: "emergency",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${BASE}/resources`)
      .then((r) => r.json())
      .then(setResources);
    fetch(`${BASE}/camps`)
      .then((r) => r.json())
      .then(setCamps);
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!form.resource_id || !form.requested_quantity || !form.camp_id) {
      setError("Please fill all fields.");
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch(`${BASE}/requests`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          resource_id: Number(form.resource_id),
          requested_quantity: Number(form.requested_quantity),
          camp_id: Number(form.camp_id),
        }),
      });
      if (!res.ok) {
        const msg = await res.text();
        setError(msg);
        setSubmitting(false);
        return;
      }
      onClose();
    } catch {
      setError("Failed to send request. Is the server running?");
      setSubmitting(false);
    }
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <h3 style={styles.title}>Request Resources</h3>

        <label style={styles.label}>Resource</label>
        <select
          name="resource_id"
          value={form.resource_id}
          onChange={handleChange}
          style={styles.input}
        >
          <option value="">Select a resource...</option>
          {resources.map((r) => (
            <option key={r.id} value={r.id}>
              {r.type} (Available: {r.quantity - r.allocated})
            </option>
          ))}
        </select>

        <label style={styles.label}>Quantity Required</label>
        <input
          name="requested_quantity"
          type="number"
          min="1"
          placeholder="Enter quantity"
          value={form.requested_quantity}
          onChange={handleChange}
          style={styles.input}
        />

        <label style={styles.label}>Relief Camp</label>
        <select
          name="camp_id"
          value={form.camp_id}
          onChange={handleChange}
          style={styles.input}
        >
          <option value="">Select a camp...</option>
          {camps.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name} - {c.location}
            </option>
          ))}
        </select>

        <div style={styles.urgencyBox}>
          <p style={styles.urgencyTitle}>Necessity</p>
          {["emergency", "urgent", "normal"].map((u) => (
            <label key={u} style={styles.radioLabel}>
              <input
                type="radio"
                name="urgency"
                value={u}
                checked={form.urgency === u}
                onChange={handleChange}
              />
              &nbsp;{u.charAt(0).toUpperCase() + u.slice(1)}
            </label>
          ))}
        </div>

        {error && <p style={styles.error}>{error}</p>}

        <div style={styles.actions}>
          <button onClick={onClose} style={styles.cancel} disabled={submitting}>
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            style={styles.submit}
            disabled={submitting}
          >
            {submitting ? "Sending..." : "Send Request"}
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
    zIndex: 1000,
  },
  modal: {
    backgroundColor: "#ffffff",
    padding: "24px",
    width: "380px",
    borderRadius: "12px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  title: { marginBottom: "4px", color: "#2f3e46", textAlign: "center" },
  label: {
    fontSize: "13px",
    fontWeight: "600",
    color: "#444",
    marginBottom: "2px",
  },
  input: {
    padding: "9px",
    fontSize: "14px",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },
  urgencyBox: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
    fontSize: "13px",
    color: "#333",
  },
  urgencyTitle: { fontWeight: "600", marginBottom: "2px" },
  radioLabel: { display: "flex", alignItems: "center", gap: "6px" },
  error: { color: "#d9534f", fontSize: "13px", margin: 0 },
  actions: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "10px",
    marginTop: "6px",
  },
  cancel: {
    padding: "8px 14px",
    border: "none",
    backgroundColor: "#ccc",
    cursor: "pointer",
    borderRadius: "6px",
  },
  submit: {
    padding: "8px 14px",
    border: "none",
    backgroundColor: "#2f3e46",
    color: "#fff",
    fontWeight: "600",
    cursor: "pointer",
    borderRadius: "6px",
  },
};

export default RequestResourceModal;
