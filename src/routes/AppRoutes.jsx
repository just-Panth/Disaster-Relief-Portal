import { Routes, Route, Navigate } from "react-router-dom";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";

import UserDashboard from "../pages/user/UserDashboard";
import VolunteerDashboard from "../pages/volunteer/VolunteerDashboard";
import AdminDashboard from "../pages/admin/AdminDashboard";
import Requests from "../pages/admin/Requests";

import ProtectedRoute from "./ProtectedRoute";

const AppRoutes = () => {
  return (
    <Routes>

      {/* Public */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Redirect Base Paths */}
      <Route path="/user" element={<Navigate to="/user/dashboard" />} />
      <Route path="/volunteer" element={<Navigate to="/volunteer/dashboard" />} />

      {/* User (Public Access Allowed) */}
      <Route path="/user/dashboard" element={<UserDashboard />} />

      {/* Volunteer + ReliefCamp */}
      <Route
        path="/volunteer/dashboard"
        element={
          <ProtectedRoute allowedRoles={["volunteer", "reliefcamp"]}>
            <VolunteerDashboard />
          </ProtectedRoute>
        }
      />

      {/* Admin */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/requests"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <Requests />
          </ProtectedRoute>
        }
      />

      {/* Catch All */}
      <Route path="*" element={<Navigate to="/" />} />

    </Routes>
  );
};

export default AppRoutes;
