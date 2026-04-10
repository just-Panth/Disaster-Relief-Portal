import { useState } from "react";
import { getResources } from "../../services/volunteerService";
import RequestResourceModal from "./RequestResourceModal";

const VolunteerResources = () => {

  const [showModal, setShowModal] = useState(false);

  const resources = getResources() || [];

  return (
    <>
      <div style={styles.header}>

        <h2>Resources</h2>

        <button
          style={styles.requestBtn}
          onClick={() => setShowModal(true)}
        >
          Request Resource
        </button>

      </div>

      <table style={styles.table}>

        <thead>
          <tr>
            <th>ID</th>
            <th>Resource</th>
            <th>Total Quantity</th>
            <th>Unit</th>
            <th>Allocated</th>
          </tr>
        </thead>

        <tbody>

          {resources.length === 0 ? (
            <tr>
              <td colSpan="5">No resources available</td>
            </tr>
          ) : (
            resources.map((r) => (
              <tr key={r.id}>
                <td>{r.id}</td>
                <td>{r.type}</td>
                <td>{r.quantity}</td>
                <td>{r.unit}</td>
                <td>{r.allocated}</td>
              </tr>
            ))
          )}

        </tbody>

      </table>

      {showModal && (
        <RequestResourceModal onClose={() => setShowModal(false)} />
      )}
    </>
  );
};

const styles = {
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px"
  },

  requestBtn: {
    padding: "8px 14px",
    backgroundColor: "#2f3e46",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "13px"
  },

  table: {
    width: "100%",
    backgroundColor: "#fff",
    borderCollapse: "collapse"
  }
};

export default VolunteerResources;
