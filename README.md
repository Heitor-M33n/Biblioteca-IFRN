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

## Como usamos IA

O **v0, da Vercel**, foi utilizado como apoio para gerar uma primeira versão do protótipo visual e do diagrama do banco de dados. Os materiais gerados foram avaliados e validados, mas permanecem sujeitos a revisão e alterações ao longo do projeto. O **Codex** foi utilizado como apoio na elaboração deste README.

### O que foi aproveitado e o que pode mudar

Foram aproveitadas como ponto de partida as ideias de navegação, organização das telas, consulta ao acervo e apresentação das informações da biblioteca, além da proposta inicial de entidades e relacionamentos do banco. A equipe revisou esses materiais e poderá ajustar telas, campos, relações e demais decisões conforme os requisitos forem definidos e implementados. Portanto, o protótipo e o diagrama não representam especificações imutáveis nem uma implementação funcional.

### Participação humana no desenvolvimento

A inteligência artificial é utilizada como recurso auxiliar e terá uso restrito a sugestões de estilização e CSS. Todo o código do sistema será desenvolvido pelos integrantes, incluindo, integralmente, as regras de negócio, a manipulação do banco de dados e os mecanismos de autenticação. Essas partes não serão geradas por IA.

### Prompt utilizado no v0

```
Crie um protótipo visual completo para uma nova versão do Sistema de Bibliotecas do IFRN (SIABI), com foco inicial na Biblioteca do Campus Pau dos Ferros. O objetivo é modernizar a experiência atual de consulta às bibliotecas e ao acervo, mantendo a identidade institucional do IFRN, mas criando uma interface muito mais moderna, limpa, intuitiva, acessível e responsiva.

PROBLEMAS QUE O PROJETO DEVE RESOLVER: Interface visual antiga e pouco intuitiva; Página da Biblioteca do Campus Pau dos Ferros com poucas informações relevantes; Consulta ao acervo pouco intuitiva; Falta de destaque para livros e informações importantes; Problemas de responsividade em dispositivos móveis; Informações da biblioteca precisam ser mais claras e organizadas; A navegação deve ser simples para estudantes, servidores e visitantes

PÚBLICO-ALVO: Estudantes do IFRN; Professores e servidores; Visitantes interessados no acervo

CRIE ESTAS 4 TELAS PRINCIPAIS:

LOGIN: Com logo e identidade visual do IFRN; E-mail ou matricula; Senha; Botão para entrar; Link para "esqueci minha senha"

LISTAGEM/CONSULTA DO ACERVO: Barra de pesquisa; Busca por título ou autor; Filtro por gênero e disponibilidade; Lista de livros com capa, titulo, autor, genero e disponibilidade; Layout organizado e fácil de utilizar

DETALHE DO LIVRO: Capa do livro; Titulo; Autor; Editora; Ano de publicação; Gênero; Descrição; Situação do livro; Consultar disponibilidade; Informações organizadas

PÁGINA DA BIBLIOTECA/CADASTRO: Nome da biblioteca (Biblioteca Paulo Freire); Campus (Pau dos Ferros); Endereço(BR-405, S/N, Bairro Chico Cajá, Pau dos Ferros - RN, CEP 59900-000); Horario de funcionamento; Telefone/email; Descrição; Foto da Biblioteca (ilustrativa); Botão salvar.

Design: Visual institucional moderno; Usar azul, verde e branco inspirados na identidade visual do IFRN; Tipografia moderna e legível; Cards com bordas suaves; Ícones simples; Cabeçalho moderno; Menu de navegação claro; Rodapé institucional; Não criar um visual excessivamente futurista; Priorizar acessibilidade e facilidade de uso

Responsividade: O protótipo deve funcionar muito bem em computador, tablet e celular; no celular, reorganize os elementos em vez de simplesmente reduzir o tamanho da página

OBS:

Este é apenas um protótipo visual, não implemente backend, banco de dados, autenticação real ou APIs, use dados fictícios apenas para demonstrar a interface, crie as páginas com aparência de um sistema real que futuramente poderá ser implementado em React + FastAPI, mantenha consistência visual entre todas as telas.
```
