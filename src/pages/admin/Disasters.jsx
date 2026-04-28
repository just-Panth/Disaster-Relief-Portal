import { useState, useEffect } from "react";
import UpdateDisasterModal from "./UpdateDisasterModal";
import {
  getDisasters,
  addDisaster,
  removeDisaster,
} from "../../services/adminService";

function Disasters() {
  const [disasters, setDisasters] = useState([]);
  const [showModal, setShowModal] = useState(false);

  // ✅ FIX: async inside effect
  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await getDisasters();
        setDisasters(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error(err);
      }
    };

    loadData();
  }, []);

  // ✅ ADD
  const handleAddDisaster = async (data) => {
    await addDisaster(data);

    const updated = await getDisasters(); // re-fetch
    setDisasters(updated);
  };

  // ✅ DELETE
  const handleRemoveDisaster = async (id) => {
    await removeDisaster(id);

    const updated = await getDisasters();
    setDisasters(updated);
  };

  return (
    <div>
      <div style={styles.header}>
        <h2>Disaster Database</h2>
        <button onClick={() => setShowModal(true)} style={styles.addBtn}>
          Update
        </button>
      </div>

      <table style={styles.table}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Location</th>
            <th>Severity</th>
            <th>Type</th>
            <th>Status</th>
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
              <td>{d.type}</td>
              <td>{d.status}</td>
              <td>{d.date ? d.date.split("T")[0] : "-"}</td>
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
    alignItems: "center",
  },
  addBtn: {
    background: "#2f3e46",
    color: "#fff",
    border: "none",
    padding: "8px 14px",
    borderRadius: "6px",
    cursor: "pointer",
  },
  table: {
    width: "100%",
    marginTop: "20px",
    borderCollapse: "collapse",
  },
};

export default Disasters;
