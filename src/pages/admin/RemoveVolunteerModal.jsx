import { useState } from "react";

const RemoveVolunteerModal = ({ onClose, onRemove, volunteers }) => {
  const [removeId, setRemoveId] = useState("");

  const handleRemoveSubmit = () => {
    if (removeId) {
      onRemove(Number(removeId));
      onClose();
    }
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <h3>Remove Volunteer</h3>
        <select
          value={removeId}
          onChange={(e) => setRemoveId(e.target.value)}
          style={styles.input}
        >
          <option value="">Select a Volunteer to Remove...</option>
          {volunteers.map((v) => (
            <option key={v.id} value={v.id}>
              {v.name} - Skill: {v.skill} (ID: {v.id})
            </option>
          ))}
        </select>
        <div style={styles.actions}>
          <button onClick={onClose} style={styles.cancel}>
            Cancel
          </button>
          <button onClick={handleRemoveSubmit} style={styles.removeBtn}>
            Remove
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
    cursor: "pointer",
    borderRadius: "4px",
  },
  removeBtn: {
    background: "#d9534f",
    color: "#fff",
    border: "none",
    padding: "8px 14px",
    cursor: "pointer",
    borderRadius: "4px",
  },
};

export default RemoveVolunteerModal;
