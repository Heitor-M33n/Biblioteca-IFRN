
import "./Login.css";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../services/authService";
import { useAuth } from "../components/AuthContext";

function Login() {
  const navigate = useNavigate();
  const { login: autenticar } = useAuth();

  const [matricula, setMatricula] = useState("");
  const [senha, setSenha] = useState("");
  const [manterConectado, setManterConectado] = useState(false);
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setErro("");

    try {
      setCarregando(true);

      const dados = await login({
        identificador: matricula,
        senha,
        manterConectado,
      });

      // Salva o usuário e o token no contexto
      autenticar(dados.user, dados.access_token);

      // Redireciona para o acervo
      navigate("/acervo");

    } catch (error) {
      setErro(
        error.message || "Não foi possível realizar o login."
      );
    } finally {
      setCarregando(false);
    }
  }

  return (
    <main className="login">
      <section className="login-lado">
        <header>
          <h1>Instituto Federal</h1>
          <p>Rio Grande do Norte</p>
        </header>

        <div>
          <p>Campus Pau dos Ferros</p>

          <h1>Biblioteca Paulo Freire</h1>

          <blockquote>
            <p>
              "Ensinar não é transferir conhecimento, mas criar
              as possibilidades para a sua própria produção
              ou a sua construção."
            </p>
            <cite>Paulo Freire</cite>
          </blockquote>
        </div>

        <div>
          <article>
            <p>Exemplares</p>
            <strong>12.480</strong>
          </article>

          <article>
            <p>Títulos</p>
            <strong>3.215</strong>
          </article>

          <article>
            <p>Seg a Sex</p>
            <strong>7h–21h</strong>
          </article>
        </div>
      </section>

      <section className="login-painel">
        <header>
          <h2>SIABI</h2>
          <p>Sistema de Bibliotecas do IFRN</p>
        </header>

        <h1>Acesse sua conta</h1>
        <p>Entre utilizando sua matrícula e senha.</p>

        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="matricula">Matrícula</label>

            <input
              id="matricula"
              type="text"
              value={matricula}
              onChange={(event) =>
                setMatricula(event.target.value)
              }
              placeholder="Digite sua matrícula"
              required
            />
          </div>

          <div className="login-senha">
            <label htmlFor="senha">Senha</label>

            <button
              type="button"
              onClick={() =>
                alert("Recuperação de senha ainda não implementada.")
              }
            >
              Esqueci minha senha
            </button>

            <input
              id="senha"
              type={mostrarSenha ? "text" : "password"}
              placeholder="Digite sua senha"
              value={senha}
              onChange={(event) => setSenha(event.target.value)}
              required
            />

            <button
              className="login-olho"
              type="button"
              onClick={() => setMostrarSenha(!mostrarSenha)}
            >
              {mostrarSenha ? "Ocultar senha" : "Mostrar senha"}
            </button>
          </div>

          <div className="login-check">
            <input
              id="manterConectado"
              type="checkbox"
              checked={manterConectado}
              onChange={(event) =>
                setManterConectado(event.target.checked)
              }
            />

            <label htmlFor="manterConectado">
              Manter conectado neste dispositivo
            </label>
          </div>

          {erro && <p role="alert">{erro}</p>}

          <button type="submit" disabled={carregando}>
            {carregando ? "Entrando..." : "Entrar"}
          </button>
        </form>

        <p className="login-ou">ou</p>

        <p>
          Ainda não tem cadastro?{" "}
          <Link to="/cadastro">Cadastre-se</Link>
        </p>

        <p className="login-nota">
          Protótipo: a autenticação estará disponível após
          a integração com a API.
        </p>
      </section>
    </main>
  );
}

export default Login;

