
import api from "../../../services/api";

// Realizar login
export async function login(dados) {
  try {
    const response = await api.post("/auth/login", {
      identificador: dados.identificador,
      senha: dados.senha,
      manterConectado: dados.manterConectado,
    });

    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.detail ||
      "Erro ao realizar login. Verifique sua conexão com o servidor."
    );
  }
}

// Cadastrar usuário
export async function cadastrar(dadosUsuario) {
  try {
    const response = await api.post("/auth/register", dadosUsuario);

    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.detail ||
      "Erro ao realizar cadastro. Verifique sua conexão com o servidor."
    );
  }
}
