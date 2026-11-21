# Execucao do Sistema

## Pre-requisitos

- Windows.
- Node.js.
- npm.
- MySQL.
- Porta MySQL `3305`.
- Usuario MySQL `root`.

## Configuracao do banco

Os parametros de conexao estao em `projeto-eventos/config/db.js`.

Ao iniciar o sistema, a aplicacao:

1. Conecta ao MySQL.
2. Cria o banco `eventos_db` caso nao exista.
3. Cria as tabelas necessarias.
4. Executa a migracao do nome antigo `usuarios` para `alunos`.
5. Mantem os dados existentes sem duplicar eventos.

O script SQL manual esta em `projeto-eventos/database/eventos.sql`.

## Execucao no Windows

### Metodo 1: arquivos BAT

1. Execute `executar_bd.bat`.
2. Execute `executar_projeto.bat`.
3. Acesse `http://localhost:3000`.

### Metodo 2: terminal

Instale as dependencias:

```bat
cd projeto-eventos
npm install
```

Inicie o projeto:

```bat
npm start
```

Para iniciar em modo de desenvolvimento:

```bat
npm run dev
```

## Importacao manual do banco

```bat
mysql -h 127.0.0.1 -P 3305 -u root -p < "projeto-eventos\database\eventos.sql"
```

Informe a senha quando solicitado.

## Rotas principais

| Recurso | URL |
|---|---|
| Painel | `http://localhost:3000/` |
| Alunos | `http://localhost:3000/alunos` |
| Novo aluno | `http://localhost:3000/alunos/novo` |
| Eventos | `http://localhost:3000/eventos` |
| Inscricoes | `http://localhost:3000/inscricoes` |

## Encerramento

Pressione `Ctrl+C` no terminal do projeto para encerrar o servidor Node.js.

## Solucao de problemas

### Erro de conexao com o banco

- Confirme se o MySQL esta iniciado.
- Confirme a porta `3305`.
- Copie `.env.example` para `.env` e confirme `MYSQL_USER`, `MYSQL_PASSWORD` e as demais variaveis.

### Porta 3000 ocupada

- Finalize o processo Node antigo.
- Inicie novamente `executar_projeto.bat`.

### Dependencias ausentes

Execute:

```bat
cd projeto-eventos
npm install
```
