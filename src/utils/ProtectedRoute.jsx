// ProtectedRoute.jsx
import { Navigate, Outlet } from "react-router-dom";

export const ProtectedRoute = ({ status }) => {
  console.log("user is not logged in or is still loading user", status);
  if (status) {
    return <p>Firebase is stil loading user info</p>;
  }
  return !status ? <Outlet /> : <Navigate to="/login" />;
};
