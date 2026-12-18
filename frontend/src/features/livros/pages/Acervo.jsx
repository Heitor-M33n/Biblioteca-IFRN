
import { useState } from "react";
import { Link } from "react-router-dom";

import livros from "../data/livros";
import "./Acervo.css";

import BarraPesquisa from "../components/BarraPesquisa";
import FiltrosAcervo from "../components/FiltrosAcervo";
import LivroCard from "../components/LivroCard";

function Acervo() {
  const [pesquisa, setPesquisa] = useState("");
  const [pesquisaAplicada, setPesquisaAplicada] = useState("");

  const [generoSelecionado, setGeneroSelecionado] = useState([]);
  const [disponibilidade, setDisponibilidade] = useState("Todas");

  const [ordenacao, setOrdenacao] = useState("relevancia");
  const [visualizacao, setVisualizacao] = useState("grade");

  // Normalizar texto para ignorar acentos e maiúsculas
  function normalizarTexto(texto) {
    return (texto || "")
      .toString()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();
  }

  // Filtragem dos livros
  const livrosFiltrados = livros.filter((livro) => {
    const termo = normalizarTexto(pesquisaAplicada);

    const titulo = normalizarTexto(livro.titulo);
    const autor = normalizarTexto(livro.autor);

    const correspondePesquisa =
      termo === "" ||
      titulo.includes(termo) ||
      autor.includes(termo);

    const correspondeGenero =
      generoSelecionado.length === 0 ||
      generoSelecionado.includes(livro.genero);

    const correspondeDisponibilidade =
      disponibilidade === "Todas" ||
      livro.status === disponibilidade;

    return (
      correspondePesquisa &&
      correspondeGenero &&
      correspondeDisponibilidade
    );
  });

  // Ordenação dos resultados
  const livrosOrdenados = [...livrosFiltrados];

  if (ordenacao === "titulo") {
    livrosOrdenados.sort((a, b) =>
      a.titulo.localeCompare(b.titulo)
    );
  }

  if (ordenacao === "autor") {
    livrosOrdenados.sort((a, b) =>
      a.autor.localeCompare(b.autor)
    );
  }

  // Novidades do acervo
  const livrosNovos = livros.filter((livro) => livro.novo);

  const novidades = (
    livrosNovos.length > 0 ? livrosNovos : livros
  ).slice(0, 4);

  // Pesquisa manual
  function pesquisar() {
    setPesquisaAplicada(pesquisa);
  }

  // Pesquisa pelas sugestões
  function pesquisarSugestao(sugestao) {
    setPesquisa(sugestao.texto);
    setPesquisaAplicada(sugestao.texto);
  }

  // Limpar filtros
  function limparFiltros() {
    setPesquisa("");
    setPesquisaAplicada("");
    setGeneroSelecionado([]);
    setDisponibilidade("Todas");
    setOrdenacao("relevancia");
  }

  return (
    <main className="acervo-page">
      <section className="acervo-intro">
        <p className="acervo-local">
          Biblioteca Paulo Freire - Campus Pau dos Ferros
        </p>

        <h1>Consultar acervo</h1>

        <p className="acervo-descricao">
          Encontre livros disponíveis no acervo da nossa biblioteca.
        </p>

        <BarraPesquisa
          pesquisa={pesquisa}
          setPesquisa={setPesquisa}
          onBuscar={pesquisar}
        />

        <div className="acervo-sugestoes">
          <span>Sugestões:</span>

          {[
            { texto: "Paulo Freire" },
            { texto: "Machado de Assis" },
            { texto: "Algoritmos" },
            { texto: "Cálculo" },
          ].map((sugestao) => (
            <button
              key={sugestao.texto}
              type="button"
              onClick={() => pesquisarSugestao(sugestao)}
            >
              {sugestao.texto}
            </button>
          ))}
        </div>
      </section>

      <section className="acervo-conteudo">
        <aside className="acervo-filtros">
          <FiltrosAcervo
            generoSelecionado={generoSelecionado}
            setGeneroSelecionado={setGeneroSelecionado}
            disponibilidade={disponibilidade}
            setDisponibilidade={setDisponibilidade}
            onLimpar={limparFiltros}
          />
        </aside>

        <div className="acervo-resultados">
          <div className="acervo-toolbar">
            <p>
              <strong>{livrosOrdenados.length}</strong> títulos encontrados
            </p>

            <div className="acervo-controles">
              <select
                value={ordenacao}
                onChange={(e) => setOrdenacao(e.target.value)}
                aria-label="Ordenar livros"
              >
                <option value="relevancia">Relevância</option>
                <option value="titulo">Título</option>
                <option value="autor">Autor</option>
              </select>

              <button
                type="button"
                className={
                  visualizacao === "grade"
                    ? "visualizacao-ativa"
                    : ""
                }
                onClick={() => setVisualizacao("grade")}
              >
                Grade
              </button>

              <button
                type="button"
                className={
                  visualizacao === "lista"
                    ? "visualizacao-ativa"
                    : ""
                }
                onClick={() => setVisualizacao("lista")}
              >
                Lista
              </button>
            </div>
          </div>

          <section className="acervo-novidades">
            <h2>Novidades no acervo</h2>

            <div className="acervo-novidades-lista">
              {novidades.map((livro) => (
                <Link
                  key={livro.id}
                  to={`/livros/${livro.id}`}
                >
                  <div className="acervo-novidade-capa">
                    {livro.capa ? (
                      <img
                        src={livro.capa}
                        alt={`Capa do livro ${livro.titulo}`}
                      />
                    ) : (
                      "Capa indisponível"
                    )}
                  </div>

                  <span>{livro.titulo}</span>
                </Link>
              ))}
            </div>
          </section>

          <section className="acervo-listagem">
            <h2>Todos os livros</h2>

            {livrosOrdenados.length > 0 ? (
              visualizacao === "grade" ? (
                <div className="livros-grade">
                  {livrosOrdenados.map((livro) => (
                    <div
                      className="livro-item"
                      key={livro.id}
                    >
                      <LivroCard livro={livro} />

                      <Link
                        className="livro-detalhes-link"
                        to={`/livros/${livro.id}`}
                      >
                        Ver detalhes
                      </Link>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="tabela-container">
                  <table className="livros-tabela">
                    <thead>
                      <tr>
                        <th>Título</th>
                        <th>Autor</th>
                        <th>Gênero</th>
                        <th>Status</th>
                        <th>Exemplares</th>
                        <th>Ações</th>
                      </tr>
                    </thead>

                    <tbody>
                      {livrosOrdenados.map((livro) => (
                        <tr key={livro.id}>
                          <td>{livro.titulo}</td>
                          <td>{livro.autor}</td>
                          <td>{livro.genero}</td>
                          <td>{livro.status}</td>
                          <td>
                            {livro.exemplares}/
                            {livro.totalExemplares}
                          </td>
                          <td>
                            <Link to={`/livros/${livro.id}`}>
                              Ver detalhes
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )
            ) : (
              <p className="acervo-vazio">
                Nenhum livro encontrado.
              </p>
            )}
          </section>
        </div>
      </section>
    </main>
  );
}

export default Acervo;
