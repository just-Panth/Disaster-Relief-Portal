import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { setRole } from "../utils/auth";

const Login = () => {
  const navigate = useNavigate();

  const [mainRole, setMainRole] = useState("user");
  const [subRole, setSubRole] = useState("reliefcamp");

  const handleLogin = () => {
    let finalRole = mainRole;

    if (mainRole === "relief") {
      finalRole = subRole;
    }

    setRole(finalRole);

    if (finalRole === "admin") navigate("/admin");
    else if (finalRole === "volunteer" || finalRole === "reliefcamp")
      navigate("/volunteer/dashboard");
    else navigate("/user/dashboard");
  };

  return (
    <div className="page-with-bg">
      <div style={styles.overlay}>
        <div style={styles.container}>

          {/* HERO */}
          <div style={styles.hero}>
            <h1 style={styles.heroTitle}>
              Disaster Relief & Resource Coordination
            </h1>
            <p style={styles.heroSubtitle}>
              “Preparedness today can save countless lives tomorrow.”
            </p>
          </div>

          {/* LOGIN CARD */}
          <div style={styles.form}>
            <h2 style={styles.heading}>Login</h2>

            {/* MAIN ROLE */}
            <div style={styles.roleBox}>
              <label style={styles.roleItem}>
                <input
                  type="radio"
                  checked={mainRole === "user"}
                  onChange={() => setMainRole("user")}
                />
                👤 User
              </label>

              <label style={styles.roleItem}>
                <input
                  type="radio"
                  checked={mainRole === "relief"}
                  onChange={() => setMainRole("relief")}
                />
                🏕️ Relief
              </label>

              <label style={styles.roleItem}>
                <input
                  type="radio"
                  checked={mainRole === "admin"}
                  onChange={() => setMainRole("admin")}
                />
                🛠️ Admin
              </label>
            </div>

            {/* RELIEF SUBROLE */}
            {mainRole === "relief" && (
              <div style={styles.subRoleBox}>
                <label>
                  <input
                    type="radio"
                    checked={subRole === "reliefcamp"}
                    onChange={() => setSubRole("reliefcamp")}
                  />
                  🏕️ Camp Member
                </label>

                <label>
                  <input
                    type="radio"
                    checked={subRole === "volunteer"}
                    onChange={() => setSubRole("volunteer")}
                  />
                  🙋 Volunteer
                </label>
              </div>
            )}

            {/* USER */}
            {mainRole === "user" && (
              <button
                style={styles.button}
                onClick={() => navigate("/user/dashboard")}
              >
                Continue →
              </button>
            )}

            {/* ADMIN LOGIN */}
            {mainRole === "admin" && (
              <div style={styles.fade}>
                <input
                  type="text"
                  placeholder="Admin ID / Email"
                  style={styles.input}
                />
                <input
                  type="password"
                  placeholder="Password"
                  style={styles.input}
                />
                <button style={styles.button} onClick={handleLogin}>
                  Login
                </button>
              </div>
            )}

            {/* RELIEF / VOLUNTEER LOGIN */}
            {mainRole === "relief" && (
              <div style={styles.fade}>
                {subRole === "reliefcamp" && (
                  <input
                    type="text"
                    placeholder="Member ID"
                    style={styles.input}
                  />
                )}
                <input
                  type="text"
                  placeholder={
                    subRole === "reliefcamp"
                      ? "Relief Camp ID"
                      : "Volunteer ID"
                  }
                  style={styles.input}
                />
                <input
                  type="password"
                  placeholder="Password"
                  style={styles.input}
                />
                <button style={styles.button} onClick={handleLogin}>
                  Login
                </button>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {

  overlay: {
    minHeight: "100vh",
    width: "100%",
  },

  container: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    gap: "30px",
    padding: "20px"
  },

  hero: {
    textAlign: "center",
    maxWidth: "700px"
  },

  heroTitle: {
    fontSize: "36px",
    fontWeight: "700"
  },

  heroSubtitle: {
    fontSize: "15px",
    fontStyle: "italic",
    color: "#444",
    marginTop: "5px"
  },

  form: {
    width: "350px",
    padding: "30px",
    borderRadius: "14px",
    background: "rgba(255,255,255,0.75)",
    backdropFilter: "blur(10px)",
    boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
    display: "flex",
    flexDirection: "column",
    gap: "14px",
    animation: "fadein 0.5s"
  },

  heading: {
    textAlign: "center",
    marginBottom: "5px"
  },

  roleBox: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: "13px"
  },

  roleItem: {
    display: "flex",
    alignItems: "center",
    gap: "4px"
  },

  subRoleBox: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: "13px",
    padding: "8px",
    backgroundColor: "#f3f5f7",
    borderRadius: "6px"
  },

  input: {
    padding: "10px",
    fontSize: "14px",
    borderRadius: "6px",
    border: "1px solid #ddd",
    width: "100%"
  },

  fade: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    animation: "fadein 0.4s"
  },

  button: {
    padding: "10px",
    backgroundColor: "#d4bfa7",
    border: "none",
    fontWeight: "600",
    cursor: "pointer",
    borderRadius: "6px",
    transition: "0.2s"
  }
};

export default Login;