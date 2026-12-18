import AppRoutes from "./routes/AppRoutes";
import { AuthProvider } from "./features/auth/components/AuthContext";

function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}

export default App;