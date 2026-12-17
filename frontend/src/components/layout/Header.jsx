
import { Link, NavLink, useLocation } from "react-router-dom";
import "./Header.css";

function Header() {
  const location = useLocation();

  const isAcervo =
    location.pathname === "/acervo" ||
    location.pathname.startsWith("/livros/");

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
        <NavLink
          to="/acervo"
          className={isAcervo ? "active" : ""}
        >
          Acervo
        </NavLink>

        <NavLink to="/sobre">
          Sobre
        </NavLink>
      </nav>

      <div className="header-actions">
        <Link to="/cadastro" className="header-cadastro">
          Cadastre-se
        </Link>

        <Link to="/login" className="header-login">
          Entrar
        </Link>
      </div>
    </header>
  );
}

export default Header;
