
function FormularioExemplar({
  exemplar,
  bibliotecas,
  atualizarCampo,
  onSubmit,
}) {
  return (
    <form onSubmit={onSubmit}>
      <div>
        <label htmlFor="tombo">Número de tombo:</label>
        <input
          id="tombo"
          type="text"
          value={exemplar.tombo}
          onChange={(event) =>
            atualizarCampo("tombo", event.target.value)
          }
          placeholder="Digite o número de tombo"
        />
      </div>

      <div>
        <label htmlFor="isbn">ISBN do livro:</label>
        <input
          id="isbn"
          type="text"
          value={exemplar.isbn}
          onChange={(event) =>
            atualizarCampo("isbn", event.target.value)
          }
          placeholder="Digite o ISBN"
        />
      </div>

      <div>
        <label htmlFor="biblioteca">Biblioteca:</label>
        <select
          id="biblioteca"
          value={exemplar.biblioteca}
          onChange={(event) =>
            atualizarCampo("biblioteca", event.target.value)
          }
        >
          <option value="">Selecione uma biblioteca</option>

          {bibliotecas.map((biblioteca) => (
            <option key={biblioteca.id} value={biblioteca.id}>
              {biblioteca.nome}
            </option>
          ))}
        </select>
      </div>

      <button type="submit">
        Cadastrar exemplar
      </button>
    </form>
  );
}

export default FormularioExemplar;
