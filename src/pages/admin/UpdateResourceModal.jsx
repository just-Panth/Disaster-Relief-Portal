import { useState, useEffect } from "react";

const UpdateResourceModal = ({ resources, onClose, onAdd, onRemove }) => {
  const [tab, setTab] = useState("add");
  const [form, setForm] = useState({ type: "", quantity: "" });
  const [resourceTypes, setResourceTypes] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/resource-types")
      .then((r) => r.json())
      .then(setResourceTypes)
      .catch(() => setResourceTypes([]));
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAdd = async () => {
    if (!form.type.trim() || !form.quantity) {
      setError("Please fill all fields.");
      return;
    }
    if (Number(form.quantity) <= 0) {
      setError("Quantity must be greater than 0.");
      return;
    }
    setSubmitting(true);
    setError("");
    await onAdd({ type: form.type.trim(), quantity: Number(form.quantity) });
    setSubmitting(false);
    onClose();
  };

  const handleRemove = async (id) => {
    await onRemove(id);
    onClose();
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <h3 style={styles.title}>Manage Resources</h3>

        {/* Tabs */}
        <div style={styles.tabs}>
          <button
            style={{
              ...styles.tab,
              ...(tab === "add" ? styles.activeTab : {}),
            }}
            onClick={() => {
              setTab("add");
              setError("");
            }}
          >
            ➕ Add Resource
          </button>
          <button
            style={{
              ...styles.tab,
              ...(tab === "remove" ? styles.activeTab : {}),
            }}
            onClick={() => {
              setTab("remove");
              setError("");
            }}
          >
            🗑 Remove Resource
          </button>
        </div>

        {/* ADD TAB */}
        {tab === "add" && (
          <div style={styles.tabContent}>
            <label style={styles.label}>Resource Type</label>
            <select
              name="type"
              value={form.type}
              onChange={handleChange}
              style={styles.input}
            >
              <option value="">Select a resource type...</option>
              {resourceTypes.map((t) => {
                const existing = resources.find((r) => r.type === t);
                return (
                  <option key={t} value={t}>
                    {t}
                    {existing
                      ? ` (current: ${existing.availableQuantity} available)`
                      : ""}
                  </option>
                );
              })}
            </select>
            {form.type &&
              (() => {
                const existing = resources.find((r) => r.type === form.type);
                return existing ? (
                  <p style={styles.hint}>
                    Current stock — Total:{" "}
                    <strong>{existing.totalQuantity}</strong> | Available:{" "}
                    <strong>{existing.availableQuantity}</strong> | Allocated:{" "}
                    <strong>{existing.allocated}</strong>. Adding quantity will
                    be added on top.
                  </p>
                ) : null;
              })()}

            <label style={styles.label}>Total Quantity</label>
            <input
              name="quantity"
              type="number"
              min="1"
              placeholder="Enter quantity"
              value={form.quantity}
              onChange={handleChange}
              style={styles.input}
            />

            {error && <p style={styles.error}>{error}</p>}

            <div style={styles.actions}>
              <button
                onClick={onClose}
                style={styles.cancel}
                disabled={submitting}
              >
                Cancel
              </button>
              <button
                onClick={handleAdd}
                style={styles.confirm}
                disabled={submitting}
              >
                {submitting
                  ? "Saving..."
                  : resources.find((r) => r.type === form.type)
                    ? "Add to Stock"
                    : "Add Resource"}
              </button>
            </div>
          </div>
        )}

        {/* REMOVE TAB */}
        {tab === "remove" && (
          <div style={styles.tabContent}>
            {resources.length === 0 ? (
              <p style={{ color: "#666" }}>No resources to remove.</p>
            ) : (
              <div style={styles.resourceList}>
                {resources.map((r) => (
                  <div key={r.id} style={styles.resourceRow}>
                    <div>
                      <strong>{r.type}</strong>
                      <span style={styles.badge}>
                        Total: {r.totalQuantity} | Available:{" "}
                        {r.availableQuantity}
                      </span>
                    </div>
                    <button
                      style={styles.removeBtn}
                      onClick={() => handleRemove(r.id)}
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            )}
            <div style={styles.actions}>
              <button onClick={onClose} style={styles.cancel}>
                Close
              </button>
            </div>
          </div>
        )}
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
    backgroundColor: "#fff",
    padding: "28px",
    width: "420px",
    borderRadius: "14px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
    display: "flex",
    flexDirection: "column",
    gap: "14px",
  },
  title: { margin: 0, textAlign: "center", color: "#2f3e46", fontSize: "20px" },
  tabs: { display: "flex", gap: "10px" },
  tab: {
    flex: 1,
    padding: "9px",
    border: "2px solid #ddd",
    borderRadius: "8px",
    background: "#f5f5f5",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "13px",
  },
  activeTab: { borderColor: "#2f3e46", background: "#2f3e46", color: "#fff" },
  tabContent: { display: "flex", flexDirection: "column", gap: "10px" },
  label: { fontSize: "13px", fontWeight: "600", color: "#444" },
  input: {
    padding: "9px",
    fontSize: "14px",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },
  hint: {
    fontSize: "12px",
    color: "#555",
    background: "#f0f4f8",
    padding: "8px",
    borderRadius: "6px",
    margin: 0,
  },
  actions: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "10px",
    marginTop: "4px",
  },
  cancel: {
    padding: "8px 14px",
    border: "none",
    backgroundColor: "#ccc",
    cursor: "pointer",
    borderRadius: "6px",
    fontWeight: "600",
  },
  confirm: {
    padding: "8px 16px",
    border: "none",
    backgroundColor: "#2f3e46",
    color: "#fff",
    fontWeight: "600",
    cursor: "pointer",
    borderRadius: "6px",
  },
  resourceList: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    maxHeight: "280px",
    overflowY: "auto",
  },
  resourceRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px 14px",
    background: "#f9f9f9",
    borderRadius: "8px",
    border: "1px solid #eee",
  },
  badge: {
    display: "block",
    fontSize: "12px",
    color: "#666",
    marginTop: "3px",
  },
  removeBtn: {
    padding: "6px 12px",
    backgroundColor: "#e6b8af",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "13px",
  },
};

export default UpdateResourceModal;
