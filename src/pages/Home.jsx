import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getDisasters } from "../services/userService";

const Home = () => {

  const navigate = useNavigate();
  const [latestDisasters, setLatestDisasters] = useState([]);

  useEffect(() => {
    getDisasters()
      .then((data) => {
        const sorted = [...(Array.isArray(data) ? data : [])]
          .sort((a, b) => new Date(b.date) - new Date(a.date))
          .slice(0, 3);
        setLatestDisasters(sorted);
      })
      .catch((err) => console.error("Failed to load disasters:", err));
  }, []);

  const getSeverityColor = (severity) => {
    switch (severity?.toLowerCase()) {
      case "extreme": return "black";
      case "high": return "red";
      case "medium": return "yellow";
      case "low": return "green";
      default: return "gray";
    }
  };

  return (
    <div className="page-with-bg">
      <div className="page-content">

        <h1 style={styles.heading}>
          Disaster Relief & Resource Coordination
        </h1>

        <p style={styles.quote}>
          “Preparedness today can save countless lives tomorrow.”
        </p>

        {/* MAIN SECTION */}
        <div style={styles.mainSection}>

          {/* LEFT AWARENESS BOX */}
          <div style={styles.awarenessBox}>
            <h2 style={styles.awarenessTitle}>
              You Can Never Be Too Aware
            </h2>

            <p style={styles.awarenessText}>
              Stay informed about disasters happening around the country.
              Awareness helps communities respond faster and save lives
              when every second matters.
            </p>

            <button
              style={styles.button}
              onClick={() => navigate("/user/dashboard")}
            >
              Check Out →
            </button>
          </div>

          {/* RIGHT ALERT BOX */}
          <div style={styles.alertBox}>
            <h3 style={styles.alertHeading}>
              ⚠ Live Disaster Alerts
            </h3>

            {latestDisasters.length === 0 ? (
              <p style={{ color: "#888", fontSize: "14px" }}>Loading latest alerts...</p>
            ) : (
              <>
                {/* Latest disaster */}
                <div style={{ ...styles.primaryAlert, borderLeftColor: getSeverityColor(latestDisasters[0]?.severity) }}>
                  <strong>
                    {latestDisasters[0].title} - {latestDisasters[0].location}
                  </strong>

                  <p style={styles.severity}>
                    Severity: {latestDisasters[0].severity}
                  </p>
                </div>

                {/* Next disasters */}
                <div style={styles.secondaryAlerts}>
                  {latestDisasters.slice(1).map((d) => (
                    <div key={d.id} style={{ ...styles.secondaryItem, borderLeft: `4px solid ${getSeverityColor(d.severity)}` }}>
                      {d.title} - {d.location}
                    </div>
                  ))}
                </div>
              </>
            )}

          </div>

        </div>

      </div>
    </div>
  );
};

const styles = {

  heading: {
    fontSize: "48px",
    marginBottom: "12px",
    color: "#2f2f2f",
    textAlign: "center",
    fontWeight: "700"
  },

  quote: {
    fontSize: "22px",
    fontStyle: "italic",
    color: "#444",
    marginBottom: "60px",
    textAlign: "center"
  },

  mainSection: {
    display: "flex",
    justifyContent: "center",
    alignItems: "stretch",
    gap: "50px",
    maxWidth: "1000px",
    margin: "0 auto"
  },

  awarenessBox: {
    flex: 1,
    background: "rgba(200,200,200,0.25)",
    backdropFilter: "blur(12px)",
    padding: "35px",
    borderRadius: "14px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
    border: "1px solid rgba(255,255,255,0.4)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center"
  },

  awarenessTitle: {
    fontSize: "26px",
    fontWeight: "700",
    marginBottom: "18px",
    color: "#222"
  },

  awarenessText: {
    fontSize: "17px",
    color: "#333",
    marginBottom: "28px",
    lineHeight: "1.5"
  },

  button: {
    padding: "12px",
    backgroundColor: "#d4bfa7",
    border: "none",
    fontWeight: "600",
    cursor: "pointer",
    borderRadius: "6px",
    width: "150px",
    fontSize: "15px"
  },

  alertBox: {
    flex: 1,
    background: "rgba(200,200,200,0.25)",
    backdropFilter: "blur(12px)",
    padding: "30px",
    borderRadius: "14px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
    border: "1px solid rgba(255,255,255,0.4)"
  },

  alertHeading: {
    marginBottom: "18px",
    fontSize: "20px",
    fontWeight: "700",
    color: "#222"
  },

  primaryAlert: {
    background: "rgba(255,255,255,0.6)",
    padding: "14px",
    borderRadius: "8px",
    marginBottom: "14px",
    borderLeft: "4px solid #d9534f",
    fontSize: "16px",
    fontWeight: "600"
  },

  severity: {
    fontSize: "14px",
    color: "#444",
    marginTop: "4px"
  },

  secondaryAlerts: {
    display: "flex",
    flexDirection: "column",
    gap: "10px"
  },

  secondaryItem: {
    background: "rgba(255,255,255,0.55)",
    padding: "10px",
    borderRadius: "6px",
    fontSize: "15px",
    fontWeight: "500"
  }

};

export default Home;