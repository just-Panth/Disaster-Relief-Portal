import { useState } from "react";

const Register = () => {
  const [role, setRole] = useState("reliefcamp");
  const [campType, setCampType] = useState("existing");

  return (
    <div className="page-with-bg">
      <div className="page-content" style={styles.container}>

        {/* Title Section */}
        <div style={styles.hero}>
          <h1 style={styles.heroTitle}>
            Disaster Relief & Resource Coordination
          </h1>
          <p style={styles.heroSubtitle}>
            “Preparedness today can save countless lives tomorrow.”
          </p>
        </div>

        {/* Register Card */}
        <div style={styles.form}>
          <h2 style={styles.heading}>Register</h2>

          <div style={styles.roleBox}>
            <label>
              <input
                type="radio"
                checked={role === "reliefcamp"}
                onChange={() => setRole("reliefcamp")}
              /> Relief Camp
            </label>

            <label>
              <input
                type="radio"
                checked={role === "volunteer"}
                onChange={() => setRole("volunteer")}
              /> Volunteer
            </label>
          </div>

          {role === "reliefcamp" && (
            <>
              <div style={styles.campTypeBox}>
                <label>
                  <input
                    type="radio"
                    checked={campType === "existing"}
                    onChange={() => setCampType("existing")}
                  /> Existing Relief Camp
                </label>
                <label>
                  <input
                    type="radio"
                    checked={campType === "new"}
                    onChange={() => setCampType("new")}
                  /> New Relief Camp
                </label>
              </div>

              {campType === "existing" ? (
                <>
                  <div style={styles.fieldGroup}>
                    <label style={styles.fieldLabel}>1. The Id of Relief Camp they belong to</label>
                    <input type="text" placeholder="Relief Camp ID" style={styles.input} />
                  </div>
                  <div style={styles.fieldGroup}>
                    <label style={styles.fieldLabel}>2. The Id of Disaster they are based on</label>
                    <input type="text" placeholder="Disaster ID" style={styles.input} />
                  </div>
                  <div style={styles.fieldGroup}>
                    <label style={styles.fieldLabel}>3. Set New Member User ID</label>
                    <input type="text" placeholder="Member ID" style={styles.input} />
                  </div>
                  <div style={styles.fieldGroup}>
                    <label style={styles.fieldLabel}>4. Set New Password</label>
                    <input type="password" placeholder="Password" style={styles.input} />
                  </div>
                </>
              ) : (
                <>
                  <div style={styles.fieldGroup}>
                    <label style={styles.fieldLabel}>1. They state the relief camp belongs</label>
                    <input type="text" placeholder="State" style={styles.input} />
                  </div>
                  <div style={styles.fieldGroup}>
                    <label style={styles.fieldLabel}>2. The Camp Name - for eg - The "local area" + Camp</label>
                    <input type="text" placeholder="Relief Camp Name" style={styles.input} />
                  </div>
                  <div style={styles.fieldGroup}>
                    <label style={styles.fieldLabel}>3. The Disaster they are based on</label>
                    <input type="text" placeholder="Disaster ID" style={styles.input} />
                  </div>
                  <div style={styles.fieldGroup}>
                    <label style={styles.fieldLabel}>4. The Number of working members in their camp</label>
                    <input type="number" placeholder="Capacity" style={styles.input} />
                  </div>
                </>
              )}
            </>
          )}

          {role === "volunteer" && (
            <>
              <div style={styles.fieldGroup}>
                <label style={styles.fieldLabel}>1. Volunteer Name</label>
                <input type="text" placeholder="Full Name" style={styles.input} />
              </div>
              <div style={styles.fieldGroup}>
                <label style={styles.fieldLabel}>2. Disaster ID</label>
                <input type="text" placeholder="Disaster ID" style={styles.input} />
              </div>
              <div style={styles.fieldGroup}>
                <label style={styles.fieldLabel}>3. Skills</label>
                <input type="text" placeholder="Skills (e.g. Medical, Rescue)" style={styles.input} />
              </div>
              <div style={styles.fieldGroup}>
                <label style={styles.fieldLabel}>4. Set new Volunteer ID</label>
                <input type="text" placeholder="Volunteer ID" style={styles.input} />
              </div>
              <div style={styles.fieldGroup}>
                <label style={styles.fieldLabel}>5. Set new Password</label>
                <input type="password" placeholder="Password" style={styles.input} />
              </div>
            </>
          )}

          <button style={styles.button}>Register</button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    paddingTop: "70px"
  },

  hero: {
    textAlign: "center",
    marginBottom: "30px",
    maxWidth: "700px"
  },
  heroTitle: {
    fontSize: "32px",
    fontWeight: "700",
    color: "#2f2f2f",
    marginBottom: "8px"
  },
  heroSubtitle: {
    fontSize: "15px",
    color: "#555",
    fontStyle: "italic"
  },

  form: {
    backgroundColor: "#ffffff",
    padding: "22px",
    borderRadius: "10px",
    width: "320px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
    display: "flex",
    flexDirection: "column",
    gap: "12px"
  },
  heading: {
    marginBottom: "10px",
    color: "#333",
    textAlign: "center"
  },
  roleBox: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: "13px",
    marginBottom: "10px",
    color: "#444"
  },
  campTypeBox: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: "13px",
    marginBottom: "10px",
    color: "#444",
    padding: "8px",
    backgroundColor: "#f3f5f7",
    borderRadius: "6px"
  },
  fieldGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "4px"
  },
  fieldLabel: {
    fontSize: "11px",
    color: "#555",
    fontWeight: "bold",
    textAlign: "left"
  },
  input: {
    padding: "9px",
    fontSize: "14px"
  },
  checkbox: {
    fontSize: "13px",
    color: "#444"
  },
  note: {
    fontSize: "12px",
    color: "#a66"
  },
  button: {
    padding: "9px",
    backgroundColor: "#d4bfa7",
    border: "none",
    fontWeight: "600",
    cursor: "pointer",
    borderRadius: "6px"
  }
};

export default Register;
