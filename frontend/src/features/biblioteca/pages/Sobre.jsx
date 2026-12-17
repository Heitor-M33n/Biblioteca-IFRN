import "./Sobre.css";
import { Link } from "react-router-dom";

function Sobre() {
  return (
    <main className="sobre container">
      <section className="sobre-capa">
        <p>IFRN - Campus Pau dos Ferros</p>
        <h1>Biblioteca Paulo Freire</h1>
      </section>

      <section className="sobre-colunas">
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
          <p className="sobre-horario">
            <span>Segunda a sexta</span>
            <span>07:00 às 21:00</span>
          </p>
          <p className="sobre-horario">
            <span>Sábado</span>
            <span>08:00 às 12:00</span>
          </p>
          <p className="sobre-horario">
            <span>Domingo</span>
            <span>Fechado</span>
          </p>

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