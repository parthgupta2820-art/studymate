import { Navigate } from "react-router";
import { useAuth } from "../context/AuthContext";

const home = (user) => (user.role === "ADMIN" ? "/admin" : "/dashboard");

export default function Guard({ role, children }) {
  const { user, loading } = useAuth();
  if (loading) return <p className="p-8">Loading...</p>;

  if (!role) return user ? <Navigate to={home(user)} replace /> : children; // guests only
  if (!user) return <Navigate to="/login" replace />;
  return user.role === role ? children : <Navigate to={home(user)} replace />;
}