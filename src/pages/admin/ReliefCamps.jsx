import { useState, useEffect } from "react";
import RemoveCampModal from "./RemoveCampModal";
import { getCamps, removeCamp } from "../../services/adminService";

function ReliefCamps() {
  const [camps, setCamps] = useState([]);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    getCamps().then(setCamps);
  }, []);

  const handleRemoveCamp = async (id) => {
    await removeCamp(id);
    const updated = await getCamps();
    setCamps(updated);
  };

  return (
    <div>
      <div style={styles.header}>
        <h2>Relief Camps</h2>
        <button onClick={() => setShowModal(true)} style={styles.updateBtn}>
          Update
        </button>
      </div>
      <table style={styles.table}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Camp Name</th>
            <th>Location</th>
            <th>Capacity</th>
            <th>Occupied</th>
          </tr>
        </thead>
        <tbody>
          {camps.map((c) => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.name}</td>
              <td>{c.location}</td>
              <td>{c.capacity}</td>
              <td>{c.occupied}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {showModal && (
        <RemoveCampModal
          camps={camps}
          onClose={() => setShowModal(false)}
          onRemove={handleRemoveCamp}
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
  updateBtn: {
    background: "#2f3e46",
    color: "#fff",
    border: "none",
    padding: "8px 14px",
    borderRadius: "6px",
    cursor: "pointer",
  },
  table: { width: "100%", borderCollapse: "collapse", marginTop: "20px" },
};

export default ReliefCamps;
