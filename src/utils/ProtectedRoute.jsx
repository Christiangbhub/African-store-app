// ProtectedRoute.jsx
import { Navigate, Outlet } from "react-router-dom";
import { auth } from "../backend/firebase"; // Your custom auth hook

export const ProtectedRoute = () => {
  const user = auth.currentUser; //defualt: user is not authenticated
  console.log(user);
  return user ? <Outlet /> : <Navigate to="/login" />;
};
