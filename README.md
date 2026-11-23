# SIABI — Biblioteca IFRN

Projeto Integrador do curso Técnico em Informática do IFRN — Campus Pau dos Ferros. A proposta é modernizar a experiência digital das bibliotecas do Instituto, começando pela Biblioteca Paulo Freire.

## Integrantes

- Heitor Ferreira da Silva
- Fabrício Osório do Nascimento
- Robson Leite de Souza Rêgo Júnior

## Problema que o projeto resolve

O portal atual de bibliotecas apresenta informações vagas ou desatualizadas e páginas de campus sem conteúdo relevante, o que dificulta encontrar dados confiáveis sobre a biblioteca e seu acervo. A consulta ao catálogo pode ser mais clara e intuitiva, o acesso ao site está sujeito a falhas como erro 403 e carregamento incorreto da interface, e a experiência em dispositivos móveis é pouco adequada.

O projeto propõe uma página institucional mais atual, acessível e responsiva, com informações úteis sobre cada biblioteca e uma consulta ao acervo mais simples. A busca poderá ser refinada por critérios como título, autor e gênero, além de apresentar a disponibilidade dos exemplares. A implementação no portal oficial depende de autorização e acesso ao sistema existente; caso isso não seja possível, a proposta poderá ser demonstrada com dados fictícios e uma API própria.

## Protótipo visual

As telas abaixo ilustram os principais fluxos planejados: consulta ao acervo, detalhes de um livro, apresentação da biblioteca, cadastro e login.

### Consulta ao acervo

![Protótipo da consulta ao acervo](prot%C3%B3tipo/acervo.jpeg)

### Detalhes do livro

![Protótipo dos detalhes de um livro](prot%C3%B3tipo/livro.jpeg)

### Página da biblioteca

![Protótipo da página da biblioteca](prot%C3%B3tipo/sobre.jpeg)

### Cadastro de usuário

![Protótipo do cadastro de usuário](prot%C3%B3tipo/cadastro.jpeg)

### Login

![Protótipo da tela de login](prot%C3%B3tipo/login.jpeg)

## Diagrama do banco de dados

O [diagrama entidade-relacionamento](docs/diagrama_banco.jpeg) apresenta um modelo simplificado em PostgreSQL para apoiar o catálogo e as operações da biblioteca. Cada tabela tem uma chave primária (`PK`); as chaves estrangeiras (`FK`) conectam os registros relacionados, e os campos marcados como únicos (`UK`) evitam duplicidade de dados, como e-mail, CPF, matrícula, ISBN e nome do gênero.

- **`usuario`** guarda dados de identificação e contato, tipo de vínculo, curso ou setor e credenciais. Uma pessoa usuária pode fazer várias reservas e empréstimos.
- **`livro`** reúne os dados bibliográficos da obra, como título, autor, editora, ano, ISBN e descrição. Cada livro pertence a um gênero, e o relacionamento permite que um gênero classifique vários livros.
- **`genero`** mantém os nomes das categorias do acervo.
- **`exemplar`** representa cada cópia física de um livro, com tombo e situação. Um livro pode ter vários exemplares; cada exemplar está associado a uma biblioteca.
- **`biblioteca`** registra informações da unidade, como nome, campus, endereço, contato e horário.
- **`reserva`** relaciona uma pessoa usuária a um livro e registra data e situação da solicitação.
- **`emprestimo`** relaciona uma pessoa usuária a um exemplar e registra as datas de empréstimo, previsão de devolução, devolução efetiva e situação.

Assim, o catálogo descreve as obras em `livro`, enquanto `exemplar` controla as cópias disponíveis em cada unidade. Reservas são feitas para uma obra; empréstimos acompanham uma cópia específica. O desenho é uma visão simplificada do modelo e pode ser refinado durante a implementação.
