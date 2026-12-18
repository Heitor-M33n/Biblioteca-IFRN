
import { useState } from "react";
import FormularioExemplar from "../components/FormularioExemplar";
import livros from "../data/livros";

function CadastroExemplar() {
  const [idLivro, setIdLivro] = useState("");
  const [livro, setLivro] = useState(null);
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");

  const [exemplar, setExemplar] = useState({
    tombo: "",
    biblioteca: "",
  });

  const [exemplares, setExemplares] = useState([]);

  const bibliotecas = [
    { id: 1, nome: "Biblioteca Paulo Freire" },
    { id: 2, nome: "Biblioteca Central" },
    { id: 3, nome: "Biblioteca Campus Pau dos Ferros" },
  ];

  function buscarLivro() {
    setErro("");
    setSucesso("");
    setLivro(null);

    if (!idLivro.trim()) {
      setErro("Digite o ID do livro.");
      return;
    }

    const encontrado = livros.find(
      (item) => String(item.id) === idLivro.trim()
    );

    if (!encontrado) {
      setErro("Nenhum livro encontrado com esse ID.");
      return;
    }

    setLivro(encontrado);
  }

  function atualizarCampo(campo, valor) {
    setExemplar((anterior) => ({
      ...anterior,
      [campo]: valor,
    }));
  }

  function cadastrarExemplar(event) {
    event.preventDefault();

    setErro("");
    setSucesso("");

    if (!livro) {
      setErro("Busque um livro antes de cadastrar o exemplar.");
      return;
    }

    if (
      !exemplar.tombo.trim() ||
      !exemplar.biblioteca
    ) {
      setErro("Preencha todos os campos.");
      return;
    }

    const novoExemplar = {
      id: exemplares.length + 1,
      tombo: exemplar.tombo,
      livroId: livro.id,
      biblioteca: exemplar.biblioteca,
    };

    setExemplares((anterior) => [
      ...anterior,
      novoExemplar,
    ]);

    setSucesso("Exemplar cadastrado com sucesso!");

    setExemplar({
      tombo: "",
      biblioteca: "",
    });
  }

  return (
    <main>
      <h1>Cadastro de Exemplar</h1>

      <p>
        Informe o ID do livro para localizar a obra
        à qual o exemplar será vinculado.
      </p>

      <div>
        <label htmlFor="idLivro">ID do livro:</label>

        <input
          id="idLivro"
          type="number"
          min="1"
          value={idLivro}
          onChange={(event) => {
            setIdLivro(event.target.value);
            setLivro(null);
            setErro("");
          }}
          placeholder="Digite o ID do livro"
        />

        <button type="button" onClick={buscarLivro}>
          Buscar livro
        </button>
      </div>

      {erro && <p role="alert">{erro}</p>}
      {sucesso && <p role="status">{sucesso}</p>}

      {livro && (
        <section>
          <h2>Livro encontrado</h2>

          <p><strong>ID:</strong> {livro.id}</p>
          <p><strong>Título:</strong> {livro.titulo}</p>

          <p>
            <strong>Autor:</strong>{" "}
            {Array.isArray(livro.autor)
              ? livro.autor.join(", ")
              : livro.autor}
          </p>

          <p><strong>Editora:</strong> {livro.editora}</p>
          <p><strong>ISBN:</strong> {livro.isbn}</p>

          <FormularioExemplar
            exemplar={exemplar}
            bibliotecas={bibliotecas}
            atualizarCampo={atualizarCampo}
            onSubmit={cadastrarExemplar}
          />
        </section>
      )}

      {exemplares.length > 0 && (
        <section>
          <h2>Exemplares cadastrados nesta sessão</h2>

          {exemplares.map((item) => (
            <div key={item.id}>
              <p>Tombo: {item.tombo}</p>
              <p>ID do livro: {item.livroId}</p>
              <p>
                Biblioteca:{" "}
                {bibliotecas.find(
                  (b) => String(b.id) === item.biblioteca
                )?.nome}
              </p>
            </div>
          ))}
        </section>
      )}
    </main>
  );
}

export default CadastroExemplar;
