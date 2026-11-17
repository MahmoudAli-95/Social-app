import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedAuthRouts() {
  const { isAuthenticated } = useAuth();
  if (isAuthenticated) {
    return <Navigate to={"/"} />;
  }
  return (
    <>
      {" "}
      <Outlet />
    </>
  );
}
