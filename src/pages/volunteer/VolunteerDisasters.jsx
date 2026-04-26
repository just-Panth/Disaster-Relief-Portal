import { useState, useEffect } from "react";
import { getDisasters } from "../../services/volunteerService";

const VolunteerDisasters = () => {
  const [disasters, setDisasters] = useState([]);

  useEffect(() => {
    getDisasters().then(setDisasters);
  }, []);

  return (
    <>
      <h2>Ongoing Disasters</h2>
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
          {disasters.length === 0 ? (
            <tr>
              <td colSpan="5">No disasters available</td>
            </tr>
          ) : (
            disasters.map((d) => (
              <tr key={d.id}>
                <td>{d.id}</td>
                <td>{d.title}</td>
                <td>{d.location}</td>
                <td>{d.severity}</td>
                <td>{d.date ? new Date(d.date).toLocaleDateString() : "-"}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </>
  );
};

const styles = {
  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "20px",
    backgroundColor: "#fff",
  },
};

export default VolunteerDisasters;
