
import "./LivroCard.css";
import { Link } from "react-router-dom";

function LivroCard({ livro }) {
  return (
    <article className="livro-card">
      <Link
        to={`/livros/${livro.id}`}
        className="livro-card-link"
      >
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

        <h3 className="livro-card-titulo">
          {livro.titulo}
        </h3>
      </Link>

      <span className="livro-card-genero">
        {livro.genero}
      </span>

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
