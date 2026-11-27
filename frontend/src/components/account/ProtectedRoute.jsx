import { Navigate, Outlet, useLocation } from "react-router-dom";

export default function ProtectedRoute() {
  const location = useLocation();
  const session = localStorage.getItem("threadrare_demo_session");

  if (session !== "active") {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return <Outlet />;
}
