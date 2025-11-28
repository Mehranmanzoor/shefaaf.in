import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const AdminRoute = ({ children }: any) => {
  const { token, role } = useContext(AuthContext);

  if (!token) return <Navigate to="/login" />;

  const r = String(role).toLowerCase();

  if (r === "admin" || r === "1") return children;

  return <Navigate to="/" />;
};

export default AdminRoute;
