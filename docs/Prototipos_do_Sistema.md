# Prototipos do Sistema

## Navegacao principal

```text
+------------------------------------------------------+
| Eventos Academicos                                   |
| Painel | Alunos | Eventos | Inscricoes               |
+------------------------------------------------------+
```

## 1. Pagina inicial

```text
+------------------------------------------------------+
| Painel do sistema                                    |
| Gerencie alunos, eventos academicos e inscricoes.     |
|                                                      |
| [ Alunos ] [ Eventos ] [ Inscricoes ]                |
|                                                      |
| Proximos eventos ativos                              |
| - Titulo - Tipo - Data - Descricao                   |
+------------------------------------------------------+
```

## 2. Tela de alunos

```text
+------------------------------------------------------+
| Alunos                         [ Novo aluno ]        |
|------------------------------------------------------|
| Nome | E-mail | Curso | Acoes                        |
| Ana Silva | ana@academico.edu | Ciencia da Computacao|
| [Editar] [Excluir]                                   |
+------------------------------------------------------+
```

Campos do formulario:

- Nome.
- E-mail.
- Curso.
- Botoes Salvar e Cancelar.

## 3. Tela de eventos

```text
+------------------------------------------------------+
| Eventos                        [ Novo evento ]       |
|------------------------------------------------------|
| Titulo | Tipo | Data | Vagas | Status | Acoes        |
+------------------------------------------------------+
```

Campos do formulario:

- Titulo.
- Descricao.
- Tipo.
- Data.
- Vagas.
- Status.

## 4. Tela de inscricoes

```text
+------------------------------------------------------+
| Inscricoes                     [ Nova inscricao ]    |
|------------------------------------------------------|
| Aluno | Evento | Tipo | Data | Presenca | Acoes      |
+------------------------------------------------------+
```

Campos da nova inscricao:

- Aluno.
- Evento.
- Participacao inicia como `Pendente`.

