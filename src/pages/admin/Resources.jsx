import { useState } from "react";
import UpdateResourceModal from "./UpdateResourceModal";
import { getResources, addResource, removeResource } from "../../services/adminService";

function Resources() {

  const [resources, setResources] = useState(getResources());
  const [showModal, setShowModal] = useState(false);

  const handleAddResource = (data) => {

    const updated = addResource(data);

    setResources(updated);
  };

  const handleRemoveResource = (id) => {
    const updated = removeResource(id);
    setResources(updated);
  };

  return (
    <div>

      <div style={styles.header}>
        <h2>Available Resources</h2>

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
            <th>Resource Type</th>
            <th>Quantity</th>
            <th>Unit</th>
          </tr>
        </thead>

        <tbody>

          {resources.map((r) => (

            <tr key={r.id}>
              <td>{r.id}</td>
              <td>{r.type}</td>
              <td>{r.quantity}</td>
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
    alignItems: "center"
  },
  addBtn: {
    background: "#2f3e46",
    color: "#fff",
    border: "none",
    padding: "8px 14px",
    borderRadius: "6px"
  },
  table: {
    width: "100%",
    marginTop: "20px",
    borderCollapse: "collapse"
  }
};

export default Resources;