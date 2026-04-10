import { Link, useNavigate, useLocation } from "react-router-dom";
import { getRole } from "../utils/auth";
import { useSidebar } from "../context/SidebarContext";

const Navbar = () => {
  const role = getRole();
  const navigate = useNavigate();
  const location = useLocation();
  const { toggleSidebar } = useSidebar();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  // Detect if user is in User Dashboard
  const isUserDashboard = location.pathname.startsWith("/user");

  // Determine if we should show the hamburger menu
  const showHamburger = role || isUserDashboard;

  return (
    <div style={styles.navbar}>
      <div style={styles.leftSection}>
        {showHamburger && (
          <button style={styles.hamburger} onClick={toggleSidebar}>
            ☰
          </button>
        )}
        <h2 style={styles.logo}>Disaster Relief Portal</h2>
      </div>

      <div style={styles.links}>

        {/* USER DASHBOARD → ONLY HOME BUTTON */}
        {isUserDashboard && (
          <Link to="/" style={styles.link}>
            Home
          </Link>
        )}

        {/* PUBLIC PAGES */}
        {!role && !isUserDashboard && (
          <>
            <Link to="/" style={styles.link}>Home</Link>
            <Link to="/login" style={styles.link}>Login</Link>
            <Link to="/register" style={styles.link}>Register</Link>
          </>
        )}

        {/* ADMIN PANEL */}
        {role === "admin" && !isUserDashboard && (
          <Link to="/admin" style={styles.link}>Admin</Link>
        )}

        {/* ADMIN / VOLUNTEER / RELIEFCAMP → LOGOUT */}
        {role && role !== "user" && !isUserDashboard && (
          <span style={styles.link} onClick={handleLogout}>
            Logout
          </span>
        )}

      </div>
    </div>
  );
};

const styles = {
  navbar: {
    height: "64px",
    backgroundColor: "#f2e8dc",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0 40px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.08)"
  },
  leftSection: {
    display: "flex",
    alignItems: "center",
    gap: "16px"
  },
  hamburger: {
    background: "none",
    border: "none",
    fontSize: "24px",
    cursor: "pointer",
    color: "#333",
    padding: "0"
  },
  logo: {
    margin: 0,
    fontSize: "20px",
    color: "#333"
  },
  links: {
    display: "flex",
    gap: "24px",
    alignItems: "center"
  },
  link: {
    textDecoration: "none",
    color: "#333",
    fontSize: "15px",
    cursor: "pointer"
  }
};

export default Navbar;