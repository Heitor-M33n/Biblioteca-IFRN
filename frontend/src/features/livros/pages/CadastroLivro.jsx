
import { useState } from "react";
import { consultarISBN } from "../services/isbnService";
import FormularioLivro from "../components/FormularioLivro";
import "./CadastroLivro.css";

function CadastroLivro() {
  const [isbn, setIsbn] = useState("");
  const [livro, setLivro] = useState(null);
  const [modo, setModo] = useState("");
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState("");

  async function buscarLivro() {
    setErro("");
    setLivro(null);

    if (!isbn.trim()) {
      setErro("Digite o ISBN do livro.");
      return;
    }

    try {
      setCarregando(true);

      const dados = await consultarISBN(isbn);
      setLivro(dados);
      setModo("isbn");
    } catch (error) {
      setErro(error.message);
    } finally {
      setCarregando(false);
    }
  }

  function cadastrarManualmente() {
    setErro("");
    setIsbn("");
    setModo("manual");

    setLivro({
      titulo: "",
      autor: [""],
      isbn: "",
      editora: "",
      genero: "",
      anoPublicacao: "",
      paginas: "",
      idioma: "",
      descricao: "",
    });
  }

  function atualizarCampo(campo, valor) {
    setLivro((anterior) => ({
      ...anterior,
      [campo]: valor,
    }));
  }

  function cadastrarLivro(event) {
    event.preventDefault();
    setErro("");

    const autores = Array.isArray(livro.autor)
      ? livro.autor
      : [livro.autor || ""];

    if (
      !livro.titulo?.trim() ||
      !autores.some((autor) => autor.trim()) ||
      (modo === "isbn" && !livro.isbn?.trim())
    ) {
      setErro(
        modo === "manual"
          ? "Preencha pelo menos o título e o autor."
          : "Preencha título, ISBN e autor."
      );
      return;
    }

    console.log("Dados do livro para cadastro:", livro);

    alert(
      "Dados validados! O cadastro será integrado ao backend posteriormente."
    );
  }

  return (
    <main className="cadastro-livro">
      <h1>Cadastro de Livro</h1>

      <p>
        Escolha como deseja cadastrar o livro.
      </p>

      {!livro && (
        <>
          <div className="consulta-isbn">
            <label htmlFor="isbn">ISBN</label>

            <input
              id="isbn"
              type="text"
              value={isbn}
              onChange={(e) => setIsbn(e.target.value)}
              placeholder="Digite o ISBN"
            />

            <button
              className="botao-consultar"
              type="button"
              onClick={buscarLivro}
              disabled={carregando}
            >
              {carregando ? "Consultando..." : "Consultar ISBN"}
            </button>
          </div>

          <div className="cadastro-manual">
            <p>Não possui ISBN ou deseja preencher os dados sozinho?</p>

            <button
              type="button"
              className="botao-manual"
              onClick={cadastrarManualmente}
            >
              Cadastrar manualmente
            </button>
          </div>
        </>
      )}

      {erro && <p role="alert">{erro}</p>}

      {livro && (
        <>
          <p>
            {modo === "manual"
              ? "Preencha manualmente as informações do livro."
              : "Confira e edite as informações encontradas."}
          </p>

          <FormularioLivro
            livro={livro}
            atualizarCampo={atualizarCampo}
            onSubmit={cadastrarLivro}
          />

          <button
            type="button"
            onClick={() => {
              setLivro(null);
              setModo("");
              setErro("");
            }}
          >
            Voltar
          </button>
        </>
      )}
    </main>
  );
}

export default CadastroLivro;
