import { useState } from "react";
import Requests from "./Requests";
import Disasters from "./Disasters";
import Resources from "./Resources";
import ReliefCamps from "./ReliefCamps";
import Volunteers from "./Volunteers";
import ResourceAllocation from "./ResourceAllocation";
import { useSidebar } from "../../context/SidebarContext";

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("disasters");
  const { isSidebarOpen } = useSidebar();
  const renderButton = (key, label) => (
    <button
      onClick={() => setActiveTab(key)}
      style={{
        ...styles.link,
        ...(activeTab === key ? styles.activeLink : {}),
      }}
    >
      {label}
    </button>
  );
  return (
    <div style={styles.container}>
      {/* Sidebar */}
      {isSidebarOpen && (
        <div style={styles.sidebar}>
          <h3 style={styles.sidebarTitle}>Admin Panel</h3>
          {renderButton("disasters", "Disaster DB")}
          {renderButton("resources", "Resource DB")}
          {renderButton("camps", "Relief Camps")}
          {renderButton("volunteers", "Volunteers")}
          {renderButton("allocations", "Resource Allocation")}
          {renderButton("requests", "Requests")}
        </div>
      )}
      {/* Content Area */}
      <div style={styles.contentWrapper}>
        <div style={styles.contentCard}>
          {activeTab === "disasters" && <Disasters />}
          {activeTab === "resources" && <Resources />}
          {activeTab === "camps" && <ReliefCamps />}
          {activeTab === "volunteers" && <Volunteers />}
          {activeTab === "allocations" && <ResourceAllocation />}
          {activeTab === "requests" && <Requests />}
        </div>
      </div>
    </div>
  );
};
const styles = {
  container: {
    display: "flex",
    minHeight: "100vh",
    backgroundColor: "#f4f6f8",
  },
  /* Sidebar */
  sidebar: {
    width: "260px",
    backgroundColor: "#2f3e46",
    padding: "24px",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    boxShadow: "2px 0 10px rgba(0,0,0,0.1)",
  },
  sidebarTitle: {
    marginBottom: "20px",
    color: "#ffffff",
    fontSize: "18px",
    fontWeight: "600",
    letterSpacing: "0.5px",
  },
  link: {
    padding: "12px 14px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "transparent",
    color: "#e6e6e6",
    cursor: "pointer",
    textAlign: "left",
    fontSize: "14px",
    transition: "all 0.2s ease",
  },
  activeLink: {
    backgroundColor: "#cad2c5",
    color: "#1b2a2f",
    fontWeight: "600",
  },
  /* Content */
  contentWrapper: {
    flex: 1,
    padding: "30px",
  },
  contentCard: {
    backgroundColor: "#ffffff",
    borderRadius: "12px",
    padding: "30px",
    minHeight: "calc(100vh - 60px)",
    boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
  },
};
export default AdminDashboard;
