import { useState, useEffect } from "react";
import UpdateResourceModal from "./UpdateResourceModal";
import {
  getResources,
  addResource,
  removeResource,
} from "../../services/adminService";

function Resources() {
  const [resources, setResources] = useState([]);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    getResources().then((data) =>
      setResources(Array.isArray(data) ? data : []),
    );

    const refresh = () => getResources().then(setResources);
    window.addEventListener("resourcesUpdated", refresh);
    return () => window.removeEventListener("resourcesUpdated", refresh);
  }, []);

  const handleAddResource = async (data) => {
    await addResource(data);
    const updated = await getResources();
    setResources(Array.isArray(updated) ? updated : []);
  };

  const handleRemoveResource = async (id) => {
    await removeResource(id);
    const updated = await getResources();
    setResources(Array.isArray(updated) ? updated : []);
  };

  return (
    <div>
      <div style={styles.header}>
        <h2>Available Resources</h2>
        <button onClick={() => setShowModal(true)} style={styles.addBtn}>
          Update
        </button>
      </div>
      <table style={styles.table}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Resource Type</th>
            <th>Total</th>
            <th>Available</th>
            <th>Allocated</th>
            <th>Unit</th>
          </tr>
        </thead>
        <tbody>
          {resources.map((r) => (
            <tr key={r.id}>
              <td>{r.id}</td>
              <td>{r.type}</td>
              <td>{r.totalQuantity}</td>
              <td
                style={{
                  color:
                    r.availableQuantity === 0
                      ? "red"
                      : r.availableQuantity < 100
                        ? "orange"
                        : "green",
                  fontWeight: "600",
                }}
              >
                {r.availableQuantity}
              </td>
              <td>{r.allocated}</td>
              <td>{r.unit}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {showModal && (
        <UpdateResourceModal
          resources={resources}
          onClose={() => setShowModal(false)}
          onAdd={handleAddResource}
          onRemove={handleRemoveResource}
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
  table: { width: "100%", marginTop: "20px", borderCollapse: "collapse" },
};

export default Resources;
