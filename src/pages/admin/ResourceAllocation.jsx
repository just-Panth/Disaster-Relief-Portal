import { useState, useEffect } from "react";
import { getAllocations } from "../../services/adminService";

function ResourceAllocation() {
  const [allocations, setAllocations] = useState([]);

  // Fixed: removed duplicate useEffect
  useEffect(() => {
    getAllocations().then(setAllocations);
  }, []);

  return (
    <div>
      <h2>Allocated Resources</h2>
      {allocations.length === 0 ? (
        <p>No allocations yet</p>
      ) : (
        <table style={styles.table}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Resource</th>
              <th>Quantity Allocated</th>
              <th>Allocated To</th>
              <th>Date</th>
              <th>Approved By</th>
            </tr>
          </thead>
          <tbody>
            {allocations.map((a) => (
              <tr key={a.id}>
                <td>{a.id}</td>
                <td>{a.resource}</td>
                <td>{a.quantity}</td>
                <td>{a.allocatedTo}</td>
                <td>{a.date ? new Date(a.date).toLocaleDateString() : "-"}</td>
                <td>{a.approvedBy}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

const styles = {
  table: { width: "100%", borderCollapse: "collapse", marginTop: "20px" },
};

export default ResourceAllocation;
