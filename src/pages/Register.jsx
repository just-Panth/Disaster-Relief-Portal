import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  registerVolunteer,
  registerCampNew,
  registerCampExisting,
} from "../services/authService";

const Register = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState("reliefcamp");
  const [campType, setCampType] = useState("existing");

  // ---- Shared state ----
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // ---- Existing camp member fields ----
  const [existingCampId, setExistingCampId] = useState("");
  const [existingDisasterId, setExistingDisasterId] = useState("");
  const [existingMemberId, setExistingMemberId] = useState("");
  const [existingPassword, setExistingPassword] = useState("");

  // ---- New camp fields ----
  const [newState, setNewState] = useState("");
  const [newCampName, setNewCampName] = useState("");
  const [newDisasterId, setNewDisasterId] = useState("");
  const [newCapacity, setNewCapacity] = useState("");

  // ---- Volunteer fields ----
  const [volName, setVolName] = useState("");
  const [volDisasterId, setVolDisasterId] = useState("");
  const [volSkills, setVolSkills] = useState("");
  const [volId, setVolId] = useState("");
  const [volPassword, setVolPassword] = useState("");

  const handleRegister = async () => {
    setError("");
    setSuccess("");
    setLoading(true);

    let result;

    try {
      if (role === "volunteer") {
        result = await registerVolunteer({
          volunteer_name: volName,
          disaster_id: volDisasterId || null,
          skill: volSkills,
          proposed_username: volId,
          password: volPassword,
        });
      } else if (role === "reliefcamp" && campType === "existing") {
        result = await registerCampExisting({
          camp_code: existingCampId,
          disaster_id: existingDisasterId || null,
          member_id: existingMemberId,
          password: existingPassword,
        });
      } else {
        // new camp
        result = await registerCampNew({
          state: newState,
          camp_name: newCampName,
          disaster_id: newDisasterId || null,
          capacity: Number(newCapacity) || 0,
        });
      }
    } catch {
      setError("Could not connect to server. Is the backend running?");
      setLoading(false);
      return;
    }

    if (result.success) {
      setSuccess(result.message);
      // Auto-redirect to login after successful registration (2 second delay)
      setTimeout(() => navigate("/login"), 2500);
    } else {
      setError(result.message || "Registration failed.");
    }
    setLoading(false);
  };

  return (
    <div className="page-with-bg">
      <div className="page-content" style={styles.container}>

        {/* Title Section */}
        <div style={styles.hero}>
          <h1 style={styles.heroTitle}>
            Disaster Relief & Resource Coordination
          </h1>
          <p style={styles.heroSubtitle}>
            "Preparedness today can save countless lives tomorrow."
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
                onChange={() => { setRole("reliefcamp"); setError(""); setSuccess(""); }}
              /> Relief Camp
            </label>

            <label>
              <input
                type="radio"
                checked={role === "volunteer"}
                onChange={() => { setRole("volunteer"); setError(""); setSuccess(""); }}
              /> Volunteer
            </label>
          </div>

          {/* ===== RELIEF CAMP FORMS ===== */}
          {role === "reliefcamp" && (
            <>
              <div style={styles.campTypeBox}>
                <label>
                  <input
                    type="radio"
                    checked={campType === "existing"}
                    onChange={() => { setCampType("existing"); setError(""); setSuccess(""); }}
                  /> Existing Relief Camp
                </label>
                <label>
                  <input
                    type="radio"
                    checked={campType === "new"}
                    onChange={() => { setCampType("new"); setError(""); setSuccess(""); }}
                  /> New Relief Camp
                </label>
              </div>

              {/* --- EXISTING CAMP --- */}
              {campType === "existing" ? (
                <>
                  <div style={styles.fieldGroup}>
                    <label style={styles.fieldLabel}>1. Relief Camp ID (e.g. KL01)</label>
                    <input
                      type="text"
                      placeholder="Relief Camp ID"
                      value={existingCampId}
                      onChange={(e) => setExistingCampId(e.target.value)}
                      style={styles.input}
                    />
                  </div>
                  <div style={styles.fieldGroup}>
                    <label style={styles.fieldLabel}>2. Disaster ID (optional)</label>
                    <input
                      type="text"
                      placeholder="Disaster ID"
                      value={existingDisasterId}
                      onChange={(e) => setExistingDisasterId(e.target.value)}
                      style={styles.input}
                    />
                  </div>
                  <div style={styles.fieldGroup}>
                    <label style={styles.fieldLabel}>3. Set New Member ID (your login username)</label>
                    <input
                      type="text"
                      placeholder="Member ID"
                      value={existingMemberId}
                      onChange={(e) => setExistingMemberId(e.target.value)}
                      style={styles.input}
                    />
                  </div>
                  <div style={styles.fieldGroup}>
                    <label style={styles.fieldLabel}>4. Set Password</label>
                    <input
                      type="password"
                      placeholder="Password"
                      value={existingPassword}
                      onChange={(e) => setExistingPassword(e.target.value)}
                      style={styles.input}
                    />
                  </div>
                </>
              ) : (
                // --- NEW CAMP ---
                <>
                  <div style={styles.fieldGroup}>
                    <label style={styles.fieldLabel}>1. State the camp belongs to</label>
                    <input
                      type="text"
                      placeholder="e.g. Kerala"
                      value={newState}
                      onChange={(e) => setNewState(e.target.value)}
                      style={styles.input}
                    />
                  </div>
                  <div style={styles.fieldGroup}>
                    <label style={styles.fieldLabel}>2. Camp Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Ernakulam Camp"
                      value={newCampName}
                      onChange={(e) => setNewCampName(e.target.value)}
                      style={styles.input}
                    />
                  </div>
                  <div style={styles.fieldGroup}>
                    <label style={styles.fieldLabel}>3. Disaster ID (optional)</label>
                    <input
                      type="text"
                      placeholder="Disaster ID"
                      value={newDisasterId}
                      onChange={(e) => setNewDisasterId(e.target.value)}
                      style={styles.input}
                    />
                  </div>
                  <div style={styles.fieldGroup}>
                    <label style={styles.fieldLabel}>4. Number of working members (capacity)</label>
                    <input
                      type="number"
                      placeholder="Capacity"
                      value={newCapacity}
                      onChange={(e) => setNewCapacity(e.target.value)}
                      style={styles.input}
                    />
                  </div>
                  <p style={styles.note}>
                    ⚠️ New camp registration requires Admin approval. You will receive your Camp ID (e.g. KL01) after approval.
                  </p>
                </>
              )}
            </>
          )}

          {/* ===== VOLUNTEER FORM ===== */}
          {role === "volunteer" && (
            <>
              <div style={styles.fieldGroup}>
                <label style={styles.fieldLabel}>1. Full Name</label>
                <input
                  type="text"
                  placeholder="Full Name"
                  value={volName}
                  onChange={(e) => setVolName(e.target.value)}
                  style={styles.input}
                />
              </div>
              <div style={styles.fieldGroup}>
                <label style={styles.fieldLabel}>2. Disaster ID (optional)</label>
                <input
                  type="text"
                  placeholder="Disaster ID"
                  value={volDisasterId}
                  onChange={(e) => setVolDisasterId(e.target.value)}
                  style={styles.input}
                />
              </div>
              <div style={styles.fieldGroup}>
                <label style={styles.fieldLabel}>3. Skills (e.g. Medical, Rescue)</label>
                <input
                  type="text"
                  placeholder="Skills"
                  value={volSkills}
                  onChange={(e) => setVolSkills(e.target.value)}
                  style={styles.input}
                />
              </div>
              <div style={styles.fieldGroup}>
                <label style={styles.fieldLabel}>4. Set Volunteer ID (your login username)</label>
                <input
                  type="text"
                  placeholder="e.g. VOL123"
                  value={volId}
                  onChange={(e) => setVolId(e.target.value)}
                  style={styles.input}
                />
              </div>
              <div style={styles.fieldGroup}>
                <label style={styles.fieldLabel}>5. Set Password</label>
                <input
                  type="password"
                  placeholder="Password"
                  value={volPassword}
                  onChange={(e) => setVolPassword(e.target.value)}
                  style={styles.input}
                />
              </div>
              <p style={styles.note}>
                ⚠️ Volunteer registration requires Admin approval. You can log in after approval.
              </p>
            </>
          )}

          {/* Feedback messages */}
          {error && <p style={styles.error}>{error}</p>}
          {success && <p style={styles.successMsg}>{success}</p>}

          <button
            style={{ ...styles.button, opacity: loading ? 0.7 : 1 }}
            onClick={handleRegister}
            disabled={loading}
          >
            {loading ? "Submitting..." : "Register"}
          </button>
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
    width: "340px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    marginBottom: "40px"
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
    fontSize: "14px",
    borderRadius: "6px",
    border: "1px solid #ddd"
  },
  note: {
    fontSize: "11px",
    color: "#a66",
    margin: 0
  },
  error: {
    color: "#d9534f",
    fontSize: "13px",
    fontWeight: "600",
    margin: 0
  },
  successMsg: {
    color: "#2e7d32",
    fontSize: "13px",
    fontWeight: "600",
    margin: 0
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
