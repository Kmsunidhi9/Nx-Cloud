import { Navigate } from "react-router-dom";
import { isTokenValid, decodeToken } from "../auth/tokenServices";

const ProtectedRoute = ({ children, role }: any) => {
  const token = localStorage.getItem("token");

  if (!token || !isTokenValid(token)) {
    localStorage.removeItem("token");
    return <Navigate to="/" />;
  }

  const payload = decodeToken(token);

  if (role && payload.role !== role) return <Navigate to="/" />;

  return children;
};

export default ProtectedRoute;