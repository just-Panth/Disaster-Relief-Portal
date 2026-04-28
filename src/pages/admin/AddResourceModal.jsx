import { useState } from "react";

const AddResourceModal = ({ onClose, onAdd }) => {
  const [form, setForm] = useState({
    type: "",
    quantity: "",
    unit: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: name === "quantity" ? Number(value) : value,
    });
  };

  const handleSubmit = () => {
    if (!form.type || !form.quantity || !form.unit) {
      alert("Please fill all fields");
      return;
    }

    onAdd(form);

    setForm({
      type: "",
      quantity: "",
      unit: "",
    });

    onClose();
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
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
  },

  modal: {
    background: "#fff",
    padding: "24px",
    width: "340px",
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

export default AddResourceModal;
