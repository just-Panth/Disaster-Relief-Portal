import { getCamps } from "../../services/volunteerService";

const VolunteerCamps = () => {
  const camps = getCamps();

  return (
    <>
      <h2>Relief Camps</h2>

      <table style={styles.table}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Camp Name</th>
            <th>Location</th>
            <th>Capacity</th>
          </tr>
        </thead>
        <tbody>
          {camps.map(camp => (
            <tr key={camp.id}>
              <td>{camp.id}</td>
              <td>{camp.name}</td>
              <td>{camp.location}</td>
              <td>{camp.capacity}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
};

const styles = {
  table: {
    width: "100%",
    backgroundColor: "#fff",
    borderCollapse: "collapse"
  }
};

export default VolunteerCamps;
