import { Navigate } from "react-router-dom";
import { useAuth } from "../hook/useAuth";
import Loader from "../componenets/Loader";

const ProtectedRoutes = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) {
    return <Loader />;
  }
  if (!user) {
    return <Navigate to={"/signin"} />;
  }

  return children;
};

export default ProtectedRoutes;
