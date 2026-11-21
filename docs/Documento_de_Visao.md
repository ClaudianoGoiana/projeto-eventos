# Documento de Visao

## 1. Introducao

O Sistema de Eventos Academicos foi desenvolvido para apoiar o gerenciamento de atividades educacionais, como palestras, workshops e minicursos.

## 2. Posicionamento

### 2.1 Problema

Instituicoes podem enfrentar dificuldade para organizar alunos, eventos, vagas e participacao em inscricoes de forma centralizada.

### 2.2 Solucao proposta

Disponibilizar uma aplicacao web simples para cadastrar alunos e eventos, realizar inscricoes e registrar presenca.

### 2.3 Publico-alvo

- Coordenacao academica.
- Organizadores de eventos.
- Alunos.
- Usuarios administrativos da instituicao.

## 3. Objetivos

- Centralizar os dados dos eventos academicos.
- Permitir o cadastro e a manutencao dos alunos.
- Controlar as vagas dos eventos.
- Registrar inscricoes e participacao.
- Mostrar um resumo na pagina inicial.

## 4. Escopo

### Incluido

- CRUD de alunos.
- CRUD de eventos.
- CRUD basico de inscricoes.
- Atualizacao do status de participacao.
- Painel com contagens gerais.
- Inicializacao e criacao automatica das tabelas.

### Nao incluido

- Autenticacao de usuarios.
- Pagamentos.
- Emissao de certificados.
- Recuperacao de senha.
- Perfis com niveis de acesso.
- API publica.

## 5. Principais usuarios

| Usuario | Responsabilidade |
|---|---|
| Administrador | Gerencia alunos, eventos e inscricoes |
| Aluno | Participa dos eventos inscritos |

## 6. Requisitos funcionais

| Codigo | Descricao |
|---|---|
| RF01 | Cadastrar, listar, editar e excluir alunos |
| RF02 | Cadastrar, listar, editar e excluir eventos |
| RF03 | Realizar inscricoes em eventos |
| RF04 | Cancelar inscricoes |
| RF05 | Registrar Pendente, Presente ou Ausente |
| RF06 | Impedir inscricao duplicada |
| RF07 | Exibir totais no painel |

## 7. Requisitos nao funcionais

- Interface responsiva em navegador.
- Banco de dados MySQL.
- Arquitetura em rotas, controladores e modelos.
- Persistencia entre reinicializacoes.
- Mensagens claras de erro e sucesso.

## 8. Tecnologias

- Node.js
- Express
- Express Handlebars
- MySQL
- mysql2/promise
- HTML e CSS

