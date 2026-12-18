
import { Link, NavLink, useLocation } from "react-router-dom";
import { useAuth } from "../../features/auth/components/AuthContext";
import "./Header.css";

function Header() {
  const location = useLocation();
  const { user, isAuthenticated, logout } = useAuth();

  const isAcervo =
    location.pathname === "/acervo" ||
    location.pathname.startsWith("/livros/");

  const isServidor = user?.tipoUsuario === "servidor";

  return (
    <header className="header">
      <div className="header-brand">
        <Link to="/" className="header-logo">
          <strong>SIABI</strong>
          <span>Sistema de Bibliotecas - IFRN</span>
        </Link>
      </div>

      <div className="header-campus">
        <span>Campus Pau dos Ferros</span>
      </div>

      <nav className="header-nav">
        <NavLink to="/acervo" className={isAcervo ? "active" : ""}>
          Acervo
        </NavLink>

        <NavLink to="/sobre">Sobre</NavLink>

        {isAuthenticated && isServidor && (
          <>
            <NavLink to="/cadastro-livro">
              Cadastrar Livro
            </NavLink>

            <NavLink to="/cadastro-exemplar">
              Cadastrar Exemplar
            </NavLink>
          </>
        )}
      </nav>

      <div className="header-actions">
        {isAuthenticated ? (
          <button onClick={logout} className="header-login">
            Sair
          </button>
        ) : (
          <>
            <Link to="/cadastro" className="header-cadastro">
              Cadastre-se
            </Link>

            <Link to="/login" className="header-login">
              Entrar
            </Link>
          </>
        )}
      </div>
    </header>
  );
}

export default Header;
