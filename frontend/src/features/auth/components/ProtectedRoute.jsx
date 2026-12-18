
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "./AuthContext";

function ProtectedRoute({ tiposPermitidos }) {
  const { isAuthenticated, loading, user } = useAuth();

  if (loading) {
    return <p>Verificando autenticação...</p>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (
    tiposPermitidos &&
    !tiposPermitidos.includes(user?.tipoUsuario)
  ) {
    return <Navigate to="/acervo" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
