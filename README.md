# Sistema de Eventos Academicos

Sistema web didatico para cadastrar alunos, eventos academicos e inscricoes.

## Tecnologias

- Node.js
- Express
- Handlebars
- MySQL
- Driver `mysql2/promise`

## Estrutura

```text
sistema_eventos_academico/
|-- executar_bd.bat
|-- executar_projeto.bat
|-- README.md
|-- docs/
`-- projeto-eventos/
    |-- app.js
    |-- config/
    |-- controllers/
    |-- database/
    |-- models/
    |-- public/
    |-- routes/
    `-- views/
```

## Inicializacao rapida

### Windows

1. Copie `.env.example` para `.env`.
2. Ajuste `MYSQL_HOST`, `MYSQL_PORT`, `MYSQL_USER` e `MYSQL_PASSWORD` no `.env`.
3. Inicie o MySQL na porta configurada.
4. Execute `executar_bd.bat`.
5. Execute `executar_projeto.bat`.
6. Abra `http://localhost:3000`.

Consulte [docs/Execucao.md](docs/Execucao.md) para os passos detalhados.

## Funcionalidades

- Painel com totais de alunos, eventos e inscricoes.
- Cadastro, consulta, edicao e exclusao de alunos.
- Cadastro, consulta, edicao e exclusao de eventos.
- Cadastro e cancelamento de inscricoes.
- Atualizacao da presenca dos inscritos.
- Protecao contra duas inscricoes do mesmo aluno no mesmo evento.

## Banco de dados

O projeto nao utiliza Sequelize. As consultas sao realizadas diretamente com SQL por meio do pacote `mysql2/promise`.

Banco: `eventos_db`

Tabelas:

- `alunos`
- `eventos`
- `inscricoes`

## Documentacao

- [Documento de Visao](docs/Documento_de_Visao.md)
- [Modelagem dos Dados](docs/Modelagem_de_Dados.md)
- [Prototipos do Sistema](docs/Prototipos_do_Sistema.md)
- [Execucao do Sistema](docs/Execucao.md)

