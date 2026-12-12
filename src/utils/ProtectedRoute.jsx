// ProtectedRoute.jsx
import { Navigate, Outlet } from "react-router-dom";

export const ProtectedRoute = ({ status }) => {
  console.log("login status", status);
  // if (status) {
  //   return <p>Firebase is stil loading user info or user not logged in</p>;
  // }
  return !status ? <Outlet /> : <Navigate to="/login" />;
};
