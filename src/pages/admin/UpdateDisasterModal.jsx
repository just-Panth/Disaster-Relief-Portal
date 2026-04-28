import { useState } from "react";

const UpdateDisasterModal = ({ onClose, onAdd, onRemove, disasters }) => {
  const [tab, setTab] = useState("add");

  const [form, setForm] = useState({
    title: "",
    type: "Flood",
    location: "",
    date: "",
    severity: "Medium",
  });

  const [removeId, setRemoveId] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAddSubmit = () => {
    if (!form.title || !form.location) {
      alert("Please fill all fields");
      return;
    }

    onAdd(form);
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
            style={{
              ...styles.tab,
              borderBottom: tab === "add" ? "2px solid #2f3e46" : "none",
              fontWeight: tab === "add" ? "700" : "400",
            }}
            onClick={() => setTab("add")}
          >
            Add New
          </div>

          <div
            style={{
              ...styles.tab,
              borderBottom: tab === "remove" ? "2px solid #2f3e46" : "none",
              fontWeight: tab === "remove" ? "700" : "400",
            }}
            onClick={() => setTab("remove")}
          >
            Remove
          </div>
        </div>

        {/* ================= ADD ================= */}
        {tab === "add" ? (
          <>
            <h3>Add New Disaster</h3>

            <input
              name="title"
              placeholder="Disaster Name"
              onChange={handleChange}
              style={styles.input}
            />

            <select
              name="type"
              onChange={handleChange}
              style={styles.input}
            >
              <option value="Flood">Flood</option>
              <option value="Earthquake">Earthquake</option>
              <option value="Cyclone">Cyclone</option>
              <option value="Drought">Drought</option>
              <option value="Landslide">Landslide</option>
              <option value="Fire">Fire</option>
              <option value="Tsunami">Tsunami</option>
              <option value="Industrial Accident">Industrial Accident</option>
              <option value="Other">Other</option>
            </select>

            <input
              name="location"
              placeholder="Location"
              onChange={handleChange}
              style={styles.input}
            />

            {/* ✅ DATE FIELD */}
            <input
              name="date"
              type="date"
              onChange={handleChange}
              style={styles.input}
            />

            <select
              name="severity"
              onChange={handleChange}
              style={styles.input}
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
              <option value="Severe">Severe</option>
            </select>

            <div style={styles.actions}>
              <button onClick={onClose} style={styles.cancel}>
                Cancel
              </button>

              <button onClick={handleAddSubmit} style={styles.submit}>
                Add
              </button>
            </div>
          </>
        ) : (
          <>
            {/* ================= REMOVE ================= */}
            <h3>Remove Disaster</h3>

            <select
              value={removeId}
              onChange={(e) => setRemoveId(e.target.value)}
              style={styles.input}
            >
              <option value="">Select Disaster</option>

              {Array.isArray(disasters) &&
                disasters.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.title} - {d.location}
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
  tabs: {
    display: "flex",
    borderBottom: "1px solid #eee",
  },
  tab: {
    flex: 1,
    textAlign: "center",
    padding: "10px",
    cursor: "pointer",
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
    borderRadius: "4px",
  },
  submit: {
    background: "#2f3e46",
    color: "#fff",
    border: "none",
    padding: "8px 14px",
    borderRadius: "4px",
  },
  removeBtn: {
    background: "#d9534f",
    color: "#fff",
    border: "none",
    padding: "8px 14px",
    borderRadius: "4px",
  },
};

export default UpdateDisasterModal;
