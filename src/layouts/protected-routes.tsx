import { Navigate } from "react-router-dom";
import { useAuth } from "@/context/auth-context";
import { LoaderPage } from "@/routes/loader-page";

const ProtectRoutes = ({ children }: { children: React.ReactNode }) => {
  const { isSignedIn, isLoaded } = useAuth();

  if (!isLoaded) {
    return <LoaderPage />;
  }

  if (!isSignedIn) {
    return <Navigate to="/signin" replace />;
  }

  return <>{children}</>;
};

export default ProtectRoutes;
