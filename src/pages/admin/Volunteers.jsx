import { useState, useEffect } from "react";
import RemoveVolunteerModal from "./RemoveVolunteerModal";
import { getVolunteers, removeVolunteer } from "../../services/adminService";

function Volunteers() {
  const [volunteers, setVolunteers] = useState([]);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    getVolunteers().then(setVolunteers);
  }, []);

  const handleRemoveVolunteer = async (id) => {
    await removeVolunteer(id);
    const updated = await getVolunteers();
    setVolunteers(updated);
  };

  return (
    <div>
      <div style={styles.header}>
        <h2>Volunteers</h2>
        <button onClick={() => setShowModal(true)} style={styles.updateBtn}>
          Update
        </button>
      </div>
      <table style={styles.table}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Skill</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {volunteers.map((v) => (
            <tr key={v.id}>
              <td>{v.id}</td>
              <td>{v.name}</td>
              <td>{v.skill}</td>
              <td>{v.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {showModal && (
        <RemoveVolunteerModal
          volunteers={volunteers}
          onClose={() => setShowModal(false)}
          onRemove={handleRemoveVolunteer}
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

export default Volunteers;
