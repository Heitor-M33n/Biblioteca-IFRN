import { Link } from "react-router-dom";

function Sobre() {
  return (
    <main>
      <header>
        <h2>SIABI</h2>
        <p>Sistema de Bibliotecas - IFRN</p>

        <nav>
          <Link to="/acervo">Acervo</Link>
          <Link to="/sobre">Sobre</Link>
          <Link to="/cadastro">Cadastre-se</Link>
          <Link to="/login">Entrar</Link>
        </nav>
      </header>

      <section>
        <p>IFRN - Campus Pau dos Ferros</p>
        <h1>Biblioteca Paulo Freire</h1>
      </section>

      <section>
        <article>
          <h2>Sobre a biblioteca</h2>

          <p>
            A Biblioteca Paulo Freire atende estudantes,
            servidores e a comunidade do Alto Oeste Potiguar,
            oferecendo acervo nas áreas de educação,
            informática, alimentos, edificações, ciências
            exatas e literatura.
          </p>

          <p>
            Dispõe de salas de estudo em grupo, computadores
            com acesso à internet e espaço acessível.
          </p>

          <Link to="/acervo">Consultar o acervo</Link>
        </article>

        <aside>
          <h3>Endereço</h3>
          <p>
            BR-405, S/N, Bairro Chico Cajá
            Pau dos Ferros - RN, CEP 59900-000
          </p>

          <h3>Horário de funcionamento</h3>
          <p>Segunda a sexta: 07:00 às 21:00</p>
          <p>Sábado: 08:00 às 12:00</p>
          <p>Domingo: Fechado</p>

          <h3>Telefone</h3>
          <p>(84) 4005-4107</p>

          <h3>E-mail</h3>
          <p>biblioteca.pf@ifrn.edu.br</p>
        </aside>
      </section>
    </main>
  );
}

export default Sobre;