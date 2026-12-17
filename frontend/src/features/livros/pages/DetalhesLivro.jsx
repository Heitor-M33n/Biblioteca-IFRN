import "./DetalhesLivro.css";
import { useParams } from "react-router-dom";
import livros from "../data/livros";

function DetalhesLivro() {
  const { id } = useParams();


  const livro = livros.find(
    (livro) => livro.id === Number(id)
  );

  if (!livro) {
    return <p>Livro não encontrado.</p>;
  }

  function compartilharLivro() {
    navigator.clipboard.writeText(window.location.href);
    alert("Link copiado!");
  }

  function consultarDisponibilidade() {
    document.getElementById("exemplares")?.scrollIntoView({
      behavior: "smooth",
    });
  }

  function reservarLivro() {
    alert("Funcionalidade de reserva ainda não implementada.");
  }

  return (
    <main className="detalhes container">
      <nav className="detalhes-caminho">
        <a href="/acervo">Acervo</a> &gt;
        <span> {livro.genero} </span> &gt;
        <span> {livro.titulo}</span>
      </nav>

      <section className="detalhes-colunas">
        <div className="detalhes-lateral">
          <div className="detalhes-capa">
            <p>Capa do livro não disponível</p>
          </div>

          <button onClick={consultarDisponibilidade}>
            Consultar disponibilidade
          </button>

          <button onClick={reservarLivro}>
            Reservar
          </button>

          <button onClick={compartilharLivro}>
            Compartilhar
          </button>

          <div>
            <h4>ONDE ENCONTRAR</h4>
            <p>Localização não informada.</p>
          </div>
        </div>

        <div className="detalhes-conteudo">
          <p>{livro.genero}</p>

          <h1>{livro.titulo}</h1>

          <p>por {livro.autor}</p>

          <section>
            <h3>Situação no Campus Pau dos Ferros</h3>

            <p>
              {livro.exemplares > 0
                ? `${livro.exemplares} de ${livro.totalExemplares} exemplares disponíveis para empréstimo`
                : "Nenhum exemplar disponível no momento"}
            </p>
          </section>

          <section className="detalhes-info">
            <h3>Informações</h3>

            <div>
              <p>Editora</p>
              <strong>Não informada</strong>
            </div>

            <div>
              <p>Ano de publicação</p>
              <strong>Não informado</strong>
            </div>

            <div>
              <p>Gênero</p>
              <strong>{livro.genero}</strong>
            </div>

            <div>
              <p>ISBN</p>
              <strong>Não informado</strong>
            </div>

            <div>
              <p>Páginas</p>
              <strong>Não informado</strong>
            </div>

            <div>
              <p>Idioma</p>
              <strong>Não informado</strong>
            </div>
          </section>

          <section>
            <h3>Descrição</h3>
            <p>Descrição não disponível.</p>
          </section>

          <section id="exemplares">
            <h3>Exemplares neste campus</h3>

            <p>{livro.totalExemplares} no total</p>

            <p>
              {livro.exemplares} disponíveis e{" "}
              {livro.totalExemplares - livro.exemplares} indisponíveis.
            </p>

            <table>
              <thead>
                <tr>
                  <th>INFORMAÇÃO</th>
                  <th>QUANTIDADE</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td>Exemplares disponíveis</td>
                  <td>{livro.exemplares}</td>
                </tr>

                <tr>
                  <td>Exemplares indisponíveis</td>
                  <td>
                    {livro.totalExemplares - livro.exemplares}
                  </td>
                </tr>

                <tr>
                  <td>Total de exemplares</td>
                  <td>{livro.totalExemplares}</td>
                </tr>
              </tbody>
            </table>
          </section>
        </div>
      </section>
    </main>
  );
}

export default DetalhesLivro;