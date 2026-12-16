
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "./AuthContext";

function ProtectedRoute() {
  const { isAuthenticated, loading } = useAuth();

  // Aguarda a verificação da sessão
  if (loading) {
    return <p>Verificando autenticação...</p>;
  }

  // Se não estiver autenticado, vai para o login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Se estiver autenticado, permite acessar a página
  return <Outlet />;
}

export default ProtectedRoute;
