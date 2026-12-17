
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <main className="home">
    
      <section className="home-hero">
        <div className="home-content">
          <span className="home-tag">
            BIBLIOTECA IFRN
          </span>

          <h2>
            Conhecimento ao seu alcance.
          </h2>

          <p>
            O SIABI é uma plataforma desenvolvida para
            facilitar o acesso ao acervo bibliográfico,
            permitindo consultar livros e encontrar
            informações de maneira simples e organizada.
          </p>

          <div className="home-buttons">
            <Link to="/login" className="home-button primary">
              Entrar
            </Link>

            <Link to="/cadastro" className="home-button secondary">
              Criar conta
            </Link>
          </div>
        </div>

        <div className="home-info">
          <div>
            <h3>Explore</h3>
            <p>Consulte os livros disponíveis no acervo.</p>
          </div>

          <div>
            <h3>Descubra</h3>
            <p>Encontre informações sobre as obras.</p>
          </div>

          <div>
            <h3>Acesse</h3>
            <p>Tenha uma experiência simples e intuitiva.</p>
          </div>
        </div>
      </section>

      <footer className="home-footer">
        SIABI • Sistema Integrado de Administração de Bibliotecas
      </footer>
    </main>
  );
}

export default Home;
