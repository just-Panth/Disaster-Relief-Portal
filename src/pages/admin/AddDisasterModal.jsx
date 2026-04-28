import { useState } from "react";

const AddDisasterModal = ({ onClose, onAdd }) => {
  const [form, setForm] = useState({
    title: "",
    location: "",
    date: "",
    severity: "Medium",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = () => {
    onAdd(form);
    onClose();
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <h3>Add New Disaster</h3>

        <input
          name="title"
          placeholder="Disaster (Flood, Earthquake, etc)"
          onChange={handleChange}
          style={styles.input}
        />

        <input
          name="location"
          placeholder="Location"
          onChange={handleChange}
          style={styles.input}
        />

        <input
          name="date"
          type="date"
          onChange={handleChange}
          style={styles.input}
        />

        <select name="severity" onChange={handleChange} style={styles.input}>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
          <option>Severe</option>
        </select>

        <div style={styles.actions}>
          <button onClick={onClose} style={styles.cancel}>
            Cancel
          </button>
          <button onClick={handleSubmit} style={styles.submit}>
            Add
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
    background: "rgba(0,0,0,0.45)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  },
  modal: {
    background: "#fff",
    padding: "24px",
    width: "360px",
    borderRadius: "12px",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  input: {
    padding: "8px",
    fontSize: "14px",
  },
  actions: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "10px",
  },
  cancel: {
    background: "#ccc",
    border: "none",
    padding: "8px",
  },
  submit: {
    background: "#2f3e46",
    color: "#fff",
    border: "none",
    padding: "8px 14px",
  },
};

export default AddDisasterModal;
