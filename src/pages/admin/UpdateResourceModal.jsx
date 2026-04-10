import { useState } from "react";

const UpdateResourceModal = ({ onClose, onAdd, onRemove, resources }) => {
  const [tab, setTab] = useState("add"); // "add" | "remove"
  
  const [form, setForm] = useState({
    type: "",
    quantity: "",
    unit: ""
  });
  const [removeId, setRemoveId] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({
      ...form,
      [name]: name === "quantity" ? Number(value) : value
    });
  };

  const handleAddSubmit = () => {
    if (!form.type || !form.quantity || !form.unit) {
      alert("Please fill all fields");
      return;
    }
    onAdd(form);
    setForm({ type: "", quantity: "", unit: "" });
    onClose();
  };

  const handleRemoveSubmit = () => {
    if (removeId) {
      onRemove(Number(removeId));
      onClose();
    }
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        {/* TABS */}
        <div style={styles.tabs}>
          <div
            style={{ ...styles.tab, borderBottom: tab === "add" ? "2px solid #2f3e46" : "none", fontWeight: tab === "add" ? "700" : "400" }}
            onClick={() => setTab("add")}
          >
            Add New
          </div>
          <div
            style={{ ...styles.tab, borderBottom: tab === "remove" ? "2px solid #2f3e46" : "none", fontWeight: tab === "remove" ? "700" : "400" }}
            onClick={() => setTab("remove")}
          >
            Remove
          </div>
        </div>

        {tab === "add" ? (
          <>
            <h3>Add New Resource</h3>
            <input
              name="type"
              placeholder="Resource Type"
              onChange={handleChange}
              style={styles.input}
            />
            <input
              name="quantity"
              type="number"
              placeholder="Quantity"
              onChange={handleChange}
              style={styles.input}
            />
            <input
              name="unit"
              placeholder="Unit (Packets, Kits, Bottles)"
              onChange={handleChange}
              style={styles.input}
            />
            <div style={styles.actions}>
              <button onClick={onClose} style={styles.cancel}>Cancel</button>
              <button onClick={handleAddSubmit} style={styles.submit}>Add</button>
            </div>
          </>
        ) : (
          <>
            <h3>Remove Resource</h3>
            <select
              value={removeId}
              onChange={(e) => setRemoveId(e.target.value)}
              style={styles.input}
            >
              <option value="">Select a Resource to Remove...</option>
              {resources.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.type} - Qty: {r.quantity} {r.unit} (ID: {r.id})
                </option>
              ))}
            </select>
            <div style={styles.actions}>
              <button onClick={onClose} style={styles.cancel}>Cancel</button>
              <button onClick={handleRemoveSubmit} style={styles.removeBtn}>Remove</button>
            </div>
          </>
        )}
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
    zIndex: 1000
  },
  modal: {
    background: "#fff",
    padding: "24px",
    width: "360px",
    borderRadius: "12px",
    display: "flex",
    flexDirection: "column",
    gap: "12px"
  },
  tabs: {
    display: "flex",
    justifyContent: "space-between",
    borderBottom: "1px solid #eee",
    marginBottom: "10px"
  },
  tab: {
    flex: 1,
    textAlign: "center",
    padding: "10px",
    cursor: "pointer",
    color: "#333",
    fontSize: "15px"
  },
  input: {
    padding: "8px",
    fontSize: "14px"
  },
  actions: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "10px"
  },
  cancel: {
    background: "#ccc",
    border: "none",
    padding: "8px",
    cursor: "pointer",
    borderRadius: "4px"
  },
  submit: {
    background: "#2f3e46",
    color: "#fff",
    border: "none",
    padding: "8px 14px",
    cursor: "pointer",
    borderRadius: "4px"
  },
  removeBtn: {
    background: "#d9534f",
    color: "#fff",
    border: "none",
    padding: "8px 14px",
    cursor: "pointer",
    borderRadius: "4px"
  }
};

export default UpdateResourceModal;
