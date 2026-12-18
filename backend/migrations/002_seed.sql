-- Dados de demonstração. ISBN e metadados bibliográficos consultados na BrasilAPI.
-- Reexecute com segurança: usuários, categorias, livros e tombos usam chaves únicas.
BEGIN;

INSERT INTO usuario (nome, email, cpf, tipo, matricula, senha_hash)
VALUES
  ('Administrador de Demonstração', 'admin@biblioteca.local', '00000000001', 'administrador', 'SEED-ADMIN', 'SEED_ONLY_REPLACE_WITH_PASSWORD_HASH'),
  ('Usuário de Demonstração', 'usuario@biblioteca.local', '00000000002', 'comum', 'SEED-COMUM', 'SEED_ONLY_REPLACE_WITH_PASSWORD_HASH')
ON CONFLICT (email) DO NOTHING;

INSERT INTO categoria (nome) VALUES
  ('Mangá'),
  ('Ficção científica'),
  ('Clássicos'),
  ('Literatura brasileira'),
  ('História'),
  ('Literatura infantil'),
  ('Literatura internacional'),
  ('Crítica literária'),
  ('Não ficção')
ON CONFLICT (nome) DO NOTHING;

INSERT INTO biblioteca (nome, campus, endereco, telefone, email, horario)
SELECT 'Biblioteca Central IFRN', 'Pau dos Ferros', 'Rua da Biblioteca, 100', NULL, 'biblioteca@biblioteca.local', 'Segunda a sexta, 8h às 20h'
WHERE NOT EXISTS (
  SELECT 1 FROM biblioteca
  WHERE nome = 'Biblioteca Central IFRN' AND campus = 'Pau dos Ferros'
);

WITH livros (isbn, titulo, autor, editora, ano_publicacao, descricao, capa_url, categoria, copias) AS (
  VALUES
    ('9788545702870', 'Akira', 'Katsuhiro Otomo; Drik Sada; Cassius Medauar; Marcelo Del Greco; Denis Takata', 'Japorama Editora e Comunicação', 2017, 'Um marco da ficção científica oriental. Tetsuo Shima começa a manifestar reações anormais após um acidente, chamando a atenção do governo e levando Kaneda a tentar salvar o amigo.', NULL, 'Mangá', 4),
    ('9788535911664', 'As Jóias de Castafiore', 'Autor não informado pela BrasilAPI', 'Companhia das Letras', NULL, NULL, NULL, 'Literatura internacional', 2),
    ('9788535914849', '1984', 'George Orwell', 'Companhia das Letras', 2009, NULL, 'https://covers.openlibrary.org/b/id/8172473-L.jpg', 'Ficção científica', 5),
    ('9788535930931', 'Grande Hotel Abismo: a Escola de Frankfurt e seus personagens', 'Autor não informado pela BrasilAPI', 'Companhia das Letras', NULL, NULL, NULL, 'Crítica literária', 1),
    ('9788535914061', 'Capitães da Areia', 'Autor não informado pela BrasilAPI', 'Companhia das Letras', NULL, NULL, NULL, 'Literatura brasileira', 3),
    ('9788535911794', 'Descobertas Perdidas: as raízes antigas da ciência moderna, dos babilônios aos maias', 'Autor não informado pela BrasilAPI', 'Companhia das Letras', NULL, NULL, NULL, 'História', 2),
    ('9788535911077', 'O Ano de 1993', 'Autor não informado pela BrasilAPI', 'Companhia das Letras', NULL, NULL, NULL, 'Literatura internacional', 1),
    ('9786556123806', 'A Literatura no Brasil', 'Afrânio Coutinho; Eduardo de Faria Coutinho', 'Global Editora', 2023, 'Introdução à literatura no Brasil, dirigida por Afrânio Coutinho e codirigida por Eduardo de Faria Coutinho.', NULL, 'Crítica literária', 2),
    ('9786559450268', 'Atual: literatura brasileira: 1ª a 3ª série (aluno)', 'William Cereja', 'Editora Atual', 2021, 'Material didático de literatura brasileira para estudantes da 1ª à 3ª série.', NULL, 'Literatura brasileira', 4),
    ('9786556924106', 'Iniciação à literatura brasileira', 'Antonio Candido', 'Todavia Editora', 2023, NULL, NULL, 'Crítica literária', 3),
    ('9786556929118', 'Uma história da literatura brasileira contemporânea', 'Regina Dalcastagnè', 'Todavia Editora', 2026, NULL, NULL, 'Crítica literária', 1),
    ('9786557111185', 'Literatura infantil brasileira', 'Marisa Lajolo; Regina Zilberman', 'Editora UNESP', 2022, 'Exame das relações entre as instituições sociais e a história da literatura infantil brasileira.', NULL, 'Literatura infantil', 3),
    ('9788535909555', 'A Revolução dos Bichos', 'George Orwell; Heitor Aquino Ferreira', 'Companhia das Letras', 2007, 'Fábula sobre uma revolta dos animais de uma granja que degenera em uma tirania ainda mais opressiva.', NULL, 'Literatura internacional', 5),
    ('9788535909531', 'A Mulher que Escreveu a Bíblia', 'Autor não informado pela BrasilAPI', 'Companhia das Letras', NULL, NULL, NULL, 'Literatura brasileira', 2),
    ('9788535911893', 'D. João VI: um príncipe entre 2 continentes', 'Autor não informado pela BrasilAPI', 'Companhia das Letras', NULL, NULL, NULL, 'História', 4),
    ('9788535911985', 'O Prisioneiro', 'Autor não informado pela BrasilAPI', 'Companhia das Letras', NULL, NULL, NULL, 'Literatura internacional', 1),
    ('9788535910940', 'Os Insones', 'Autor não informado pela BrasilAPI', 'Companhia das Letras', NULL, NULL, NULL, 'Literatura brasileira', 2),
    ('9788535911084', 'A Cidade e a Infância', 'José Luandino Vieira', 'Companhia das Letras', 2007, 'Livro de estreia de José Luandino Vieira, publicado originalmente em Lisboa em 1960.', NULL, 'Literatura internacional', 3),
    ('9788535913958', 'Modernismo: o fascínio da heresia de Baudelaire a Beckett e mais um pouco', 'Autor não informado pela BrasilAPI', 'Companhia das Letras', NULL, NULL, NULL, 'Crítica literária', 2),
    ('9788535911213', 'Primeira Poesia', 'Autor não informado pela BrasilAPI', 'Companhia das Letras', NULL, NULL, NULL, 'Literatura internacional', 1),
    ('9788535912555', 'Ciências Morais', 'Autor não informado pela BrasilAPI', 'Companhia das Letras', NULL, NULL, NULL, 'Literatura internacional', 2),
    ('9788535911435', 'As Dúvidas do Sr. Darwin: o retrato do criador da teoria da evolução', 'Autor não informado pela BrasilAPI', 'Companhia das Letras', NULL, NULL, NULL, 'História', 4),
    ('9788535911091', 'Infiel: minha vida', 'Autor não informado pela BrasilAPI', 'Companhia das Letras', NULL, NULL, NULL, 'Não ficção', 3),
    ('9788535911725', 'O Grande Vazio: diálogos sobre política, sexo, Deus, boxe, moral, mito, pôquer e má consciência na América', 'Autor não informado pela BrasilAPI', 'Companhia das Letras', NULL, NULL, NULL, 'Não ficção', 1),
    ('9788535911565', 'O Caçador de Tormentas', 'Autor não informado pela BrasilAPI', 'Companhia das Letras', NULL, NULL, NULL, 'Literatura internacional', 2),
    ('9788535910995', 'Sobre a Beleza', 'Autor não informado pela BrasilAPI', 'Companhia das Letras', NULL, NULL, NULL, 'Literatura internacional', 3),
    ('9788535911657', 'Putas Assassinas', 'Roberto Bolaño; Eduardo Brandão', 'Companhia das Letras', 2008, NULL, NULL, 'Literatura internacional', 4),
    ('9788535911442', 'Os Cientistas e seus Experimentos de Arromba', 'Autor não informado pela BrasilAPI', 'Companhia das Letras', NULL, NULL, NULL, 'Literatura infantil', 2)
), inseridos AS (
  INSERT INTO livro (titulo, autor, editora, ano_publicacao, isbn, descricao, capa_url, categoria_id)
  SELECT l.titulo, l.autor, l.editora, l.ano_publicacao, l.isbn, l.descricao, l.capa_url, c.id
  FROM livros l
  JOIN categoria c ON c.nome = l.categoria
  ON CONFLICT (isbn) DO NOTHING
  RETURNING id, isbn
)
INSERT INTO exemplar (livro_id, biblioteca_id, tombo, situacao)
SELECT b.id,
       lib.id,
       'SEED-' || RIGHT(b.isbn, 6) || '-' || LPAD(n.numero::text, 2, '0'),
       'disponivel'
FROM inseridos i
JOIN livros l ON l.isbn = i.isbn
JOIN livro b ON b.id = i.id
CROSS JOIN LATERAL generate_series(1, l.copias) AS n(numero)
CROSS JOIN LATERAL (
  SELECT id FROM biblioteca
  WHERE nome = 'Biblioteca Central IFRN' AND campus = 'Pau dos Ferros'
  ORDER BY id LIMIT 1
) lib
ON CONFLICT (tombo) DO NOTHING;

COMMIT;
