import "./LivroCard.css";

function LivroCard({ livro }) {
  return (
    <article className="livro-card">
      <div className="livro-card-capa">
        {livro.capa ? (
          <img
            src={livro.capa}
            alt={`Capa do livro ${livro.titulo}`}
          />
        ) : (
          <div className="livro-card-sem-capa">
            Capa indisponível
          </div>
        )}
      </div>

      <span className="livro-card-genero">
        {livro.genero}
      </span>

      <h3 className="livro-card-titulo">
        {livro.titulo}
      </h3>

      <p className="livro-card-autor">
        {livro.autor}
      </p>

      <p className="livro-card-status">
        {livro.status}
      </p>

      <p className="livro-card-exemplares">
        {livro.exemplares}/{livro.totalExemplares} exemplares
      </p>
    </article>
  );
}

export default LivroCard;
