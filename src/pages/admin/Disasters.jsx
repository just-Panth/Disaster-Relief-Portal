import { useState } from "react";
import UpdateDisasterModal from "./UpdateDisasterModal";
import { getDisasters, addDisaster, removeDisaster } from "../../services/adminService";

function Disasters() {

  const [disasters, setDisasters] = useState(getDisasters());
  const [showModal, setShowModal] = useState(false);

  const handleAddDisaster = (data) => {
    const updated = addDisaster(data);
    setDisasters(updated);
  };

  const handleRemoveDisaster = (id) => {
    const updated = removeDisaster(id);
    setDisasters(updated);
  };

  return (
    <div>
      <div style={styles.header}>
        <h2>Disaster Database</h2>

        <button
          onClick={() => setShowModal(true)}
          style={styles.addBtn}
        >
          Update
        </button>
      </div>

      <table style={styles.table}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Disaster</th>
            <th>Location</th>
            <th>Severity</th>
            <th>Date</th>
          </tr>
        </thead>

        <tbody>
          {disasters.map((d) => (
            <tr key={d.id}>
              <td>{d.id}</td>
              <td>{d.title}</td>
              <td>{d.location}</td>
              <td>{d.severity}</td>
              <td>{d.date}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {showModal && (
        <UpdateDisasterModal
          disasters={disasters}
          onClose={() => setShowModal(false)}
          onAdd={handleAddDisaster}
          onRemove={handleRemoveDisaster}
        />
      )}
    </div>
  );
}

const styles = {
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },
  addBtn: {
    background: "#2f3e46",
    color: "#fff",
    border: "none",
    padding: "8px 14px",
    borderRadius: "6px",
    cursor: "pointer"
  },
  table: {
    width: "100%",
    marginTop: "20px",
    borderCollapse: "collapse"
  }
};

export default Disasters;