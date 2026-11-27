# Modelagem dos Dados

## Banco de dados

- Sistema: MySQL
- Nome do banco: `eventos_db`
- Porta: `3305`
- Acesso: configurado em `projeto-eventos/config/db.js`

O projeto nao utiliza Sequelize. As operacoes SQL sao feitas diretamente com `mysql2/promise`.

## Diagrama entidade-relacionamento

```text
+----------------+       +-------------------+
|    alunos      |       |      eventos      |
|----------------|       |-------------------|
| id (PK)        |       | id (PK)           |
| nome           |       | titulo            |
| email (UNIQUE) |       | descricao         |
| curso          |       | tipo              |
+-------+--------+       | data_evento       |
        |                | vagas             |
        |                | status            |
        |                +---------+---------+
        |                          |
        | 1                        | 1
        |                          |
        |       0 ou muitos        |
        +----------+   +-----------+
                   |   |
              +----+---+----+
              | inscricoes  |
              |-------------|
              | id (PK)     |
              | aluno_id(FK)|
              | evento_id(FK)|
              | presenca    |
              +-------------+
```

![alt text](image.png)

## Tabela alunos

| Campo | Tipo | Restricao | Descricao |
|---|---|---|---|
| id | INT | PK, AUTO_INCREMENT | Identificador |
| nome | VARCHAR(100) | NOT NULL | Nome do aluno |
| email | VARCHAR(100) | NOT NULL, UNIQUE | E-mail do aluno |
| curso | VARCHAR(100) | NOT NULL | Curso do aluno |

## Tabela eventos

| Campo | Tipo | Restricao | Descricao |
|---|---|---|---|
| id | INT | PK, AUTO_INCREMENT | Identificador |
| titulo | VARCHAR(150) | NOT NULL | Nome do evento |
| descricao | TEXT | - | Descricao |
| tipo | VARCHAR(50) | NOT NULL | Palestra, minicurso ou workshop |
| data_evento | DATE | NOT NULL | Data da realizacao |
| vagas | INT | NOT NULL, 30 por padrao | Quantidade de vagas |
| status | VARCHAR(20) | NOT NULL, Ativo por padrao | Situacao do evento |

## Tabela inscricoes

| Campo | Tipo | Restricao | Descricao |
|---|---|---|---|
| id | INT | PK, AUTO_INCREMENT | Identificador |
| aluno_id | INT | FK, NOT NULL | Referencia o aluno |
| evento_id | INT | FK, NOT NULL | Referencia o evento |
| presenca | VARCHAR(20) | NOT NULL, Pendente por padrao | Pendente, Presente ou Ausente |

### Relacionamentos

- Um aluno pode possuir varias inscricoes.
- Um evento pode possuir varios alunos inscritos.
- Cada par `(aluno_id, evento_id)` deve ser unico.
- A exclusao de um aluno remove suas inscricoes.
- A exclusao de um evento remove suas inscricoes.

