# Modelagem do banco de dados

O modelo representa o acervo do Sistema de Bibliotecas do IFRN em PostgreSQL. Cada livro pertence a uma categoria e pode ter vários exemplares físicos. Cada exemplar fica vinculado a uma biblioteca. Empréstimos associam usuários a exemplares e registram as datas previstas e efetivas de devolução. A tabela `reserva` foi removida do modelo.

## Entidades e regras

- `usuario`: armazena identificação, contato, tipo de usuário (`administrador` ou `comum`), matrícula opcional e hash da senha. E-mail e CPF são únicos; a matrícula, quando informada, também deve ser única.
- `categoria`: representa a área de conhecimento do livro, como matemática, literatura, química ou informática. Cada categoria tem nome único.
- `livro`: armazena os dados bibliográficos e referencia uma categoria. O ISBN é único quando informado.
- `exemplar`: representa uma cópia física, identificada pelo tombo único, vinculada a um livro e a uma biblioteca. A situação pode ser `disponivel`, `emprestimo`, `consulta_local` ou `indisponivel`. A observação pode detalhar exceções, como perda ou dano.
- `biblioteca`: guarda nome, campus, endereço e informações de contato e horário.
- `emprestimo`: registra o usuário, o exemplar emprestado, as datas e o status (`ativo`, `devolvido` ou `perdido`). A data de devolução fica vazia enquanto não houver devolução registrada.

## Cardinalidades

- Uma categoria pode classificar vários livros; cada livro referencia uma categoria.
- Um livro pode ter vários exemplares; cada exemplar referencia um livro.
- Uma biblioteca pode manter vários exemplares; cada exemplar referencia uma biblioteca.
- Um usuário pode ter vários empréstimos; cada empréstimo referencia um usuário.
- Um exemplar pode aparecer em vários registros de empréstimo ao longo do tempo; cada empréstimo referencia um exemplar.

As chaves primárias são identificadores seriais. Campos essenciais e chaves estrangeiras são obrigatórios conforme representado no DBML; telefone, e-mail e horário da biblioteca, telefone do usuário, matrícula, dados bibliográficos complementares e observações são opcionais.
