import { getCamps } from "../../services/userService";

const UserCamps = () => {

  const camps = getCamps();

  return (
    <>
      <h2>Relief Camps</h2>

      <table style={styles.table}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Camp</th>
            <th>Location</th>
            <th>Capacity</th>
          </tr>
        </thead>
        <tbody>
          {camps.map(c => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.name}</td>
              <td>{c.location}</td>
              <td>{c.capacity}</td>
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
    backgroundColor: "#fff"
  }
};

export default UserCamps;