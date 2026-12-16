
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { cadastrar } from "../services/authService";

function Cadastro() {
  const navigate = useNavigate();

  const [tipoUsuario, setTipoUsuario] = useState("estudante");

  const [nome, setNome] = useState("");
  const [matricula, setMatricula] = useState("");
  const [curso, setCurso] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");

  const [senha, setSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const [aceitouTermos, setAceitouTermos] = useState(false);

  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setErro("");

    if (senha.length < 8) {
      setErro("A senha precisa ter no mínimo 8 caracteres.");
      return;
    }

    if (senha !== confirmarSenha) {
      setErro("As senhas não são iguais.");
      return;
    }

    if (!aceitouTermos) {
      setErro("Você precisa aceitar o regulamento.");
      return;
    }

    try {
      setCarregando(true);

      const dadosUsuario = {
        tipoUsuario,
        nome,
        matricula,
        curso,
        email,
        telefone,
        senha,
      };

      const resposta = await cadastrar(dadosUsuario);

      console.log("Resposta do cadastro:", resposta);


    } catch (error) {
      setErro(
        error.message || "Não foi possível realizar o cadastro."
      );
    } finally {
      setCarregando(false);
    }
  }

  return (
    <main>
      <header>
        <h2>SIABI</h2>
        <p>Sistema de Bibliotecas - IFRN</p>

        <nav>
          <Link to="/acervo">Acervo</Link>
          <Link to="/sobre">Sobre</Link>
          <Link to="/login">Entrar</Link>
        </nav>
      </header>

      <section>
        <p>Novo usuário</p>

        <h1>Cadastro de usuário</h1>

        <p>
          Cadastre-se para reservar livros, renovar empréstimos
          e acompanhar seu histórico na Biblioteca Paulo Freire.
        </p>

        <form onSubmit={handleSubmit}>
          <section>
            <h3>Vínculo com o IFRN</h3>
            <p>Selecione o tipo de usuário.</p>

            <div>
              <label>
                <input
                  type="radio"
                  name="tipoUsuario"
                  value="estudante"
                  checked={tipoUsuario === "estudante"}
                  onChange={(event) =>
                    setTipoUsuario(event.target.value)
                  }
                />

                Estudante
                <small>Matrícula ativa no IFRN</small>
              </label>

              <label>
                <input
                  type="radio"
                  name="tipoUsuario"
                  value="servidor"
                  checked={tipoUsuario === "servidor"}
                  onChange={(event) =>
                    setTipoUsuario(event.target.value)
                  }
                />

                Servidor
                <small>Professor ou técnico</small>
              </label>

              <label>
                <input
                  type="radio"
                  name="tipoUsuario"
                  value="visitante"
                  checked={tipoUsuario === "visitante"}
                  onChange={(event) =>
                    setTipoUsuario(event.target.value)
                  }
                />

                Visitante
                <small>Comunidade externa</small>
              </label>
            </div>
          </section>

          <section>
            <h3>Dados pessoais</h3>
            <p>Informações para identificação no balcão.</p>

            <div>
              <label htmlFor="nome">Nome completo *</label>

              <input
                id="nome"
                type="text"
                placeholder="Digite seu nome completo"
                value={nome}
                onChange={(event) => setNome(event.target.value)}
                required
              />
            </div>

            {tipoUsuario !== "visitante" && (
              <>
                <div>
                  <label htmlFor="matricula">Matrícula *</label>

                  <input
                    id="matricula"
                    type="text"
                    placeholder="Ex.: 20231094040012"
                    value={matricula}
                    onChange={(event) =>
                      setMatricula(event.target.value)
                    }
                    required
                  />
                </div>

                <div>
                  <label htmlFor="curso">Curso *</label>

                  <select
                    id="curso"
                    value={curso}
                    onChange={(event) => setCurso(event.target.value)}
                    required
                  >
                    <option value="">Selecione</option>
                    <option value="informatica">
                      Técnico em Informática
                    </option>
                    <option value="outro">
                      Outro
                    </option>
                  </select>
                </div>
              </>
            )}

            <div>
              <label htmlFor="email">E-mail *</label>

              <input
                id="email"
                type="email"
                placeholder="nome@escolar.ifrn.edu.br"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </div>

            <div>
              <label htmlFor="telefone">
                Telefone / WhatsApp
              </label>

              <input
                id="telefone"
                type="tel"
                placeholder="(84) 90000-0000"
                value={telefone}
                onChange={(event) =>
                  setTelefone(event.target.value)
                }
              />
            </div>
          </section>

          <section>
            <h3>Acesso ao sistema</h3>

            <p>
              Você usará o e-mail ou a matrícula para entrar.
            </p>

            <div>
              <label htmlFor="senha">Senha *</label>

              <input
                id="senha"
                type="password"
                placeholder="Digite sua senha"
                value={senha}
                onChange={(event) => setSenha(event.target.value)}
                minLength={8}
                required
              />

              <small>Mínimo de 8 caracteres.</small>
            </div>

            <div>
              <label htmlFor="confirmarSenha">
                Confirmar senha *
              </label>

              <input
                id="confirmarSenha"
                type="password"
                placeholder="Confirme sua senha"
                value={confirmarSenha}
                onChange={(event) =>
                  setConfirmarSenha(event.target.value)
                }
                minLength={8}
                required
              />
            </div>

            <div>
              <input
                id="termos"
                type="checkbox"
                checked={aceitouTermos}
                onChange={(event) =>
                  setAceitouTermos(event.target.checked)
                }
              />

              <label htmlFor="termos">
                Li e concordo com o regulamento de empréstimos
                das bibliotecas do IFRN.
              </label>
            </div>
          </section>

          {erro && <p role="alert">{erro}</p>}

          <div>
            <Link to="/login">Já possui cadastro? Entrar</Link>

            <button type="submit" disabled={carregando}>
              {carregando ? "Salvando..." : "Salvar cadastro"}
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}

export default Cadastro;
