import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { setRole } from "../utils/auth";
import { login } from "../services/authService";

const Login = () => {
  const navigate = useNavigate();

  const [mainRole, setMainRole] = useState("user");
  const [subRole, setSubRole] = useState("reliefcamp");

  // Admin credentials
  const [adminId, setAdminId] = useState("");
  const [adminPassword, setAdminPassword] = useState("");

  // Volunteer credentials
  const [volunteerId, setVolunteerId] = useState("");
  const [volunteerPassword, setVolunteerPassword] = useState("");

  // Relief camp member credentials
  const [memberId, setMemberId] = useState("");
  const [campId, setCampId] = useState("");
  const [campPassword, setCampPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setError("");
    setLoading(true);

    // User — no credentials required
    if (mainRole === "user") {
      setRole("user");
      navigate("/user/dashboard");
      setLoading(false);
      return;
    }

    let result;
    try {
      if (mainRole === "admin") {
        result = await login({ username: adminId, password: adminPassword });
      } else if (subRole === "volunteer") {
        result = await login({ username: volunteerId, password: volunteerPassword });
      } else {
        // reliefcamp — also pass the camp code to verify membership
        result = await login({
          username: memberId,
          password: campPassword,
          entity_id: campId,
        });
      }
    } catch {
      setError("Could not connect to server. Is the backend running?");
      setLoading(false);
      return;
    }

    if (result.success) {
      setRole(result.role);
      if (result.role === "admin") navigate("/admin");
      else navigate("/volunteer/dashboard");
    } else {
      setError(result.message || "Invalid credentials.");
    }

    setLoading(false);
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
              "Preparedness today can save countless lives tomorrow."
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
                  onChange={() => { setMainRole("user"); setError(""); }}
                />
                👤 User
              </label>

              <label style={styles.roleItem}>
                <input
                  type="radio"
                  checked={mainRole === "relief"}
                  onChange={() => { setMainRole("relief"); setError(""); }}
                />
                🏕️ Relief
              </label>

              <label style={styles.roleItem}>
                <input
                  type="radio"
                  checked={mainRole === "admin"}
                  onChange={() => { setMainRole("admin"); setError(""); }}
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
                    onChange={() => { setSubRole("reliefcamp"); setError(""); }}
                  />
                  🏕️ Camp Member
                </label>

                <label>
                  <input
                    type="radio"
                    checked={subRole === "volunteer"}
                    onChange={() => { setSubRole("volunteer"); setError(""); }}
                  />
                  🙋 Volunteer
                </label>
              </div>
            )}

            {/* USER — direct entry, no auth */}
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
                  placeholder="Admin Username"
                  value={adminId}
                  onChange={(e) => setAdminId(e.target.value)}
                  style={styles.input}
                />
                <input
                  type="password"
                  placeholder="Password"
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  style={styles.input}
                  onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                />
                {error && <p style={styles.error}>{error}</p>}
                <button style={styles.button} onClick={handleLogin} disabled={loading}>
                  {loading ? "Logging in..." : "Login"}
                </button>
              </div>
            )}

            {/* VOLUNTEER LOGIN */}
            {mainRole === "relief" && subRole === "volunteer" && (
              <div style={styles.fade}>
                <input
                  type="text"
                  placeholder="Volunteer ID"
                  value={volunteerId}
                  onChange={(e) => setVolunteerId(e.target.value)}
                  style={styles.input}
                />
                <input
                  type="password"
                  placeholder="Password"
                  value={volunteerPassword}
                  onChange={(e) => setVolunteerPassword(e.target.value)}
                  style={styles.input}
                  onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                />
                {error && <p style={styles.error}>{error}</p>}
                <button style={styles.button} onClick={handleLogin} disabled={loading}>
                  {loading ? "Logging in..." : "Login"}
                </button>
              </div>
            )}

            {/* RELIEF CAMP MEMBER LOGIN */}
            {mainRole === "relief" && subRole === "reliefcamp" && (
              <div style={styles.fade}>
                <input
                  type="text"
                  placeholder="Member ID"
                  value={memberId}
                  onChange={(e) => setMemberId(e.target.value)}
                  style={styles.input}
                />
                <input
                  type="text"
                  placeholder="Relief Camp ID (e.g. KL01)"
                  value={campId}
                  onChange={(e) => setCampId(e.target.value)}
                  style={styles.input}
                />
                <input
                  type="password"
                  placeholder="Password"
                  value={campPassword}
                  onChange={(e) => setCampPassword(e.target.value)}
                  style={styles.input}
                  onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                />
                {error && <p style={styles.error}>{error}</p>}
                <button style={styles.button} onClick={handleLogin} disabled={loading}>
                  {loading ? "Logging in..." : "Login"}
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

  error: {
    color: "#d9534f",
    fontSize: "13px",
    margin: 0,
    fontWeight: "600"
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