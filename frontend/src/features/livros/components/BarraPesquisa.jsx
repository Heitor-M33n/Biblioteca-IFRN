
import "./BarraPesquisa.css";

function BarraPesquisa({
  pesquisa,
  setPesquisa,
  onBuscar,
}) {
  return (
    <form
      className="barra"
      onSubmit={(e) => {
        e.preventDefault();
        onBuscar();
      }}
    >
      <input
        type="text"
        placeholder="Pesquise por título ou autor..."
        value={pesquisa}
        onChange={(e) => setPesquisa(e.target.value)}
      />

      <button type="submit">
        Buscar
      </button>
    </form>
  );
}

export default BarraPesquisa;
