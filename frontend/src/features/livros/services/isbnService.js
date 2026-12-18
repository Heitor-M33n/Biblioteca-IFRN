
const ISBN_API = "https://brasilapi.com.br/api/isbn/v1";

export async function consultarISBN(isbn) {
  try {
    const isbnLimpo = isbn.replace(/[^0-9Xx]/g, "");

    if (![10, 13].includes(isbnLimpo.length)) {
      throw new Error("Digite um ISBN válido.");
    }

    const response = await fetch(`${ISBN_API}/${isbnLimpo}`);

    if (response.status === 404) {
      throw new Error("Livro não encontrado para esse ISBN.");
    }

    if (response.status === 400) {
      throw new Error("ISBN inválido.");
    }

    if (!response.ok) {
      throw new Error("Erro ao consultar a BrasilAPI.");
    }

    const dados = await response.json();

    return {
      titulo: dados.title || "Não encontrado",

      editora: dados.publisher || "Não encontrado",

      genero: dados.subjects?.length
        ? dados.subjects
        : ["Não encontrado"],

      autor: dados.authors?.length
        ? dados.authors
        : ["Não encontrado"],

      anoPublicacao: dados.year || "Não encontrado",

      isbn: dados.isbn || isbnLimpo,

      paginas: dados.page_count || "Não encontrado",

      idioma: dados.language || "Não encontrado",

      descricao: dados.synopsis || "Não encontrado",
    };

  } catch (error) {
    throw new Error(
      error.message || "Não foi possível consultar o ISBN."
    );
  }
}
