import "./FiltrosAcervo.css";

const generos = [
  "Administração",
  "Computação",
  "Educação",
  "Física",
  "Literatura Brasileira",
  "Matemática",
  "Química",
];

const disponibilidades = [
  "Todas",
  "Disponível",
  "Emprestado",
  "Reservado",
];

function FiltrosAcervo({
  generoSelecionado,
  setGeneroSelecionado,
  disponibilidade,
  setDisponibilidade,
  onLimpar,
}) {
  return (
    <aside className="filtros">
      <h2>Filtros</h2>

      <button type="button" onClick={onLimpar}>
        Limpar
      </button>

      <h3>Gênero</h3>

      {generos.map((genero) => (
        <label key={genero}>
          <input
            type="checkbox"
            checked={generoSelecionado.includes(genero)}
            onChange={(e) => {
              if (e.target.checked) {
                setGeneroSelecionado([
                  ...generoSelecionado,
                  genero,
                ]);
              } else {
                setGeneroSelecionado(
                  generoSelecionado.filter(
                    (item) => item !== genero
                  )
                );
              }
            }}
          />

          {genero}
        </label>
      ))}

      <h3>Disponibilidade</h3>

      {disponibilidades.map((status) => (
        <label key={status}>
          <input
            type="radio"
            name="disponibilidade"
            value={status}
            checked={disponibilidade === status}
            onChange={() => setDisponibilidade(status)}
          />

          {status}
        </label>
      ))}
    </aside>
  );
}

export default FiltrosAcervo;