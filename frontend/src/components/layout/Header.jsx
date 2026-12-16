import { Link, NavLink, useLocation } from "react-router-dom";

function Header() {
  const location = useLocation();

  const isAcervo =
    location.pathname === "/acervo" ||
    location.pathname.startsWith("/livros/");

  return (
    <header>
      <div>
        <Link to="/acervo">
          <strong>SIABI</strong>
          <span>Sistema de Bibliotecas - IFRN</span>
        </Link>
      </div>

      <div>
        <span>Campus Pau dos Ferros</span>
      </div>

      <nav>
        <NavLink
          to="/acervo"
          className={isAcervo ? "active" : ""}
        >
          Acervo
        </NavLink>

        <NavLink to="/sobre">
          Sobre
        </NavLink>

        <NavLink to="/cadastro">
          Cadastre-se
        </NavLink>
      </nav>

      <Link to="/login">
        Entrar
      </Link>
    </header>
  );
}

export default Header;