import "./BarraPesquisa.css";

function BarraPesquisa({
  pesquisa,
  setPesquisa,
  campo,
  setCampo,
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
      <select
        value={campo}
        onChange={(e) => setCampo(e.target.value)}
      >
        <option value="titulo">Título</option>
        <option value="autor">Autor</option>
      </select>

      <input
        type="text"
        placeholder="Ex.: Paulo Freire, Vidas Secas, Cálculo..."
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