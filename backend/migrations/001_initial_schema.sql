-- Schema inicial do banco de dados da Biblioteca IFRN (PostgreSQL).

CREATE TYPE tipo_usuario AS ENUM ('administrador', 'comum');
CREATE TYPE situacao_exemplar AS ENUM (
  'disponivel',
  'emprestimo',
  'consulta_local',
  'indisponivel'
);
CREATE TYPE status_emprestimo AS ENUM ('ativo', 'devolvido', 'perdido');

CREATE TABLE usuario (
  id SERIAL PRIMARY KEY,
  nome VARCHAR(150) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  cpf CHAR(11) NOT NULL UNIQUE,
  telefone VARCHAR(20),
  tipo tipo_usuario NOT NULL,
  matricula VARCHAR(20) UNIQUE,
  senha_hash VARCHAR(255) NOT NULL,
  criado_em TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE categoria (
  id SERIAL PRIMARY KEY,
  nome VARCHAR(60) NOT NULL UNIQUE
);

CREATE TABLE livro (
  id SERIAL PRIMARY KEY,
  titulo VARCHAR(200) NOT NULL,
  autor VARCHAR(150) NOT NULL,
  editora VARCHAR(100),
  ano_publicacao SMALLINT,
  isbn VARCHAR(17) UNIQUE,
  descricao TEXT,
  capa_url VARCHAR(255),
  categoria_id INTEGER NOT NULL REFERENCES categoria (id)
);

CREATE TABLE biblioteca (
  id SERIAL PRIMARY KEY,
  nome VARCHAR(120) NOT NULL,
  campus VARCHAR(80) NOT NULL,
  endereco VARCHAR(200) NOT NULL,
  telefone VARCHAR(20),
  email VARCHAR(150),
  horario VARCHAR(120)
);

CREATE TABLE exemplar (
  id SERIAL PRIMARY KEY,
  livro_id INTEGER NOT NULL REFERENCES livro (id),
  biblioteca_id INTEGER NOT NULL REFERENCES biblioteca (id),
  tombo VARCHAR(20) NOT NULL UNIQUE,
  situacao situacao_exemplar NOT NULL,
  observacao VARCHAR(100)
);

CREATE TABLE emprestimo (
  id SERIAL PRIMARY KEY,
  usuario_id INTEGER NOT NULL REFERENCES usuario (id),
  exemplar_id INTEGER NOT NULL REFERENCES exemplar (id),
  data_emprestimo DATE NOT NULL,
  data_prevista DATE NOT NULL,
  data_devolucao DATE,
  status status_emprestimo NOT NULL
);
