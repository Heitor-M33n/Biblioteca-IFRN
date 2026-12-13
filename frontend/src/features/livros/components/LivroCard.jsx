function LivroCard({ livro }) {
  return (
    <article>
      <div>
        <img
          src={livro.capa || ""}
          alt={`Capa do livro ${livro.titulo}`}
        />
      </div>

      <span>{livro.genero}</span>

      <h3>{livro.titulo}</h3>

      <p>{livro.autor}</p>

      <p>{livro.status}</p>

      <p>
        {livro.exemplares}/{livro.totalExemplares} exemplares
      </p>
    </article>
  );
}

export default LivroCard;