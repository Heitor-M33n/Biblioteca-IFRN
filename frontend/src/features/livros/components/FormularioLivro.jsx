
import "./FormularioLivro.css";

function FormularioLivro({ livro, atualizarCampo, onSubmit }) {
  const generos = Array.isArray(livro.genero)
    ? livro.genero
    : livro.genero
      ? [livro.genero]
      : [];

  const autores = Array.isArray(livro.autor)
    ? livro.autor
    : livro.autor
      ? [livro.autor]
      : [];

  return (
    <form onSubmit={onSubmit}>
      <h2>Conferir informações do livro</h2>

      <p>
        Confira os dados e faça as alterações necessárias.
      </p>

      <label>Título</label>
      <input
        type="text"
        value={livro.titulo || ""}
        onChange={(e) => atualizarCampo("titulo", e.target.value)}
        required
      />

      <label>Editora</label>
      <input
        type="text"
        value={livro.editora || ""}
        onChange={(e) => atualizarCampo("editora", e.target.value)}
      />

      <label>Gênero</label>
      <input
        type="text"
        value={generos.join(", ")}
        onChange={(e) =>
          atualizarCampo(
            "genero",
            e.target.value.split(",").map((item) => item.trim())
          )
        }
      />

      <label>Autor</label>
      <input
        type="text"
        value={autores.join(", ")}
        onChange={(e) =>
          atualizarCampo(
            "autor",
            e.target.value.split(",").map((item) => item.trim())
          )
        }
        required
      />

      <label>Ano de publicação</label>
      <input
        type="number"
        value={livro.anoPublicacao || ""}
        onChange={(e) =>
          atualizarCampo("anoPublicacao", e.target.value)
        }
      />

      <label>ISBN (opcional)</label>
      <input
        type="text"
        value={livro.isbn || ""}
        onChange={(e) => atualizarCampo("isbn", e.target.value)}
      />

      <label>Quantidade de páginas</label>
      <input
        type="number"
        min="1"
        value={livro.paginas || ""}
        onChange={(e) => atualizarCampo("paginas", e.target.value)}
      />

      <label>Idioma</label>
      <input
        type="text"
        value={livro.idioma || ""}
        onChange={(e) => atualizarCampo("idioma", e.target.value)}
      />

      <label>Descrição</label>
      <textarea
        value={livro.descricao || ""}
        onChange={(e) => atualizarCampo("descricao", e.target.value)}
        rows={5}
      />

      <button type="submit">
        Confirmar cadastro
      </button>
    </form>
  );
}

export default FormularioLivro;
