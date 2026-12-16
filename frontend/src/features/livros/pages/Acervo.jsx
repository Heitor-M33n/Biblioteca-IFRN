
import { useState } from "react";

import livros from "../data/livros";
import { Link } from "react-router-dom";

import BarraPesquisa from "../components/BarraPesquisa";
import FiltrosAcervo from "../components/FiltrosAcervo";
import LivroCard from "../components/LivroCard";

function Acervo() {
  const [pesquisa, setPesquisa] = useState("");
  const [pesquisaAplicada, setPesquisaAplicada] = useState("");
  const [campo, setCampo] = useState("titulo");

  const [generoSelecionado, setGeneroSelecionado] = useState([]);
  const [disponibilidade, setDisponibilidade] = useState("Todas");

  const [ordenacao, setOrdenacao] = useState("relevancia");
  const [visualizacao, setVisualizacao] = useState("grade");

  const livrosFiltrados = livros.filter((livro) => {
    const termo = pesquisaAplicada.toLowerCase();

    const correspondePesquisa = livro[campo]
      .toLowerCase()
      .includes(termo);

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

  function limparFiltros() {
    setPesquisa("");
    setPesquisaAplicada("");
    setGeneroSelecionado([]);
    setDisponibilidade("Todas");
    setOrdenacao("relevancia");
  }

  function pesquisar() {
    setPesquisaAplicada(pesquisa);
  }

  return (
    <main>
      <section>
        <p>
          Biblioteca Pau dos Ferros - Campus Pau dos Ferros
        </p>

        <h1>Consultar acervo</h1>

        <BarraPesquisa
          pesquisa={pesquisa}
          setPesquisa={setPesquisa}
          campo={campo}
          setCampo={setCampo}
          onBuscar={pesquisar}
        />

        <div>
          <span>Sugestões: </span>

          {[
            { texto: "Paulo Freire", campo: "autor" },
            { texto: "Machado de Assis", campo: "autor" },
            { texto: "Algoritmos", campo: "titulo" },
            { texto: "Cálculo", campo: "titulo" },
          ].map((sugestao) => (
            <button
              key={sugestao.texto}
              type="button"
              onClick={() => {
                setCampo(sugestao.campo);
                setPesquisa(sugestao.texto);
                setPesquisaAplicada(sugestao.texto);
              }}
            >
              {sugestao.texto}
            </button>
          ))}
        </div>
      </section>

      <section>
        <FiltrosAcervo
          generoSelecionado={generoSelecionado}
          setGeneroSelecionado={setGeneroSelecionado}
          disponibilidade={disponibilidade}
          setDisponibilidade={setDisponibilidade}
          onLimpar={limparFiltros}
        />

        <div>

          <div>
            <p>
              {livrosOrdenados.length} títulos encontrados
            </p>

            <select
              value={ordenacao}
              onChange={(e) => setOrdenacao(e.target.value)}
            >
              <option value="relevancia">Relevância</option>
              <option value="titulo">Título</option>
              <option value="autor">Autor</option>
            </select>

            <button
              type="button"
              onClick={() => setVisualizacao("grade")}
            >
              Grade
            </button>

            <button
              type="button"
              onClick={() => setVisualizacao("lista")}
            >
              Lista
            </button>
          </div>

         <section>
  <h2>Todos os livros</h2>

  {livrosOrdenados.length > 0 ? (
    visualizacao === "grade" ? (

     
      <div>
        {livrosOrdenados.map((livro) => (
          <div key={livro.id}>
             <LivroCard livro={livro} />

             <Link to={`/livros/${livro.id}`}>
             Ver detalhes
            </Link>
          </div>
        ))}
      </div>

    ) : (

      <table>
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
                {livro.exemplares}/{livro.totalExemplares}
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

    )
  ) : (
    <p>Nenhum livro encontrado.</p>
  )}
</section> 
        </div>
      </section>
    </main>
  );
}

export default Acervo;