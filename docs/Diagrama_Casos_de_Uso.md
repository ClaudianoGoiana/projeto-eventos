# Diagrama de Casos de Uso

## 1. Identificacao

| Item | Conteudo |
|---|---|
| Sistema | Sistema de Eventos Academicos |
| Documento | Diagrama de casos de uso e descricoes |
| Versao | 1.0 |

## 2. Atores

| Ator | Descricao |
|---|---|
| Administrador | Gerencia alunos, eventos, inscricoes e participaçao dos participantes. |
| Aluno | Consulta os eventos disponiveis e participa de um evento por meio da inscricao registrada no sistema. |
| Sistema | Executa regras de integridade, controla vagas e persiste os dados no banco MySQL. |

Observacao: o sistema atual nao possui login nem controle de perfis de acesso. Os atores representam os perfis de uso previstos, mas todas as telas podem ser acessadas pelas rotas publicas da aplicacao.

## 3. Diagrama de casos de uso

```mermaid
flowchart LR
    ADM["Administrador"]
    ALU["Aluno"]
    SIS["Sistema"]

    subgraph S["Sistema de Eventos Academicos"]
        UC01["UC01 - Consultar painel"]
        UC02["UC02 - Gerenciar alunos"]
        UC03["UC03 - Cadastrar aluno"]
        UC04["UC04 - Consultar alunos"]
        UC05["UC05 - Editar aluno"]
        UC06["UC06 - Excluir aluno"]

        UC07["UC07 - Gerenciar eventos"]
        UC08["UC08 - Cadastrar evento"]
        UC09["UC09 - Consultar eventos"]
        UC10["UC10 - Editar evento"]
        UC11["UC11 - Excluir evento"]

        UC12["UC12 - Gerenciar inscricoes"]
        UC13["UC13 - Realizar inscricao"]
        UC14["UC14 - Consultar inscricoes"]
        UC15["UC15 - Atualizar presenca"]
        UC16["UC16 - Cancelar inscricao"]

        UC02 -. "inclui" .-> UC03
        UC02 -. "inclui" .-> UC04
        UC02 -. "inclui" .-> UC05
        UC02 -. "inclui" .-> UC06

        UC07 -. "inclui" .-> UC08
        UC07 -. "inclui" .-> UC09
        UC07 -. "inclui" .-> UC10
        UC07 -. "inclui" .-> UC11

        UC12 -. "inclui" .-> UC13
        UC12 -. "inclui" .-> UC14
        UC12 -. "inclui" .-> UC15
        UC12 -. "inclui" .-> UC16
    end

    ADM --> UC01
    ADM --> UC02
    ADM --> UC07
    ADM --> UC12

    ALU --> UC09
    ALU --> UC13
    ALU --> UC14

    SIS --> UC01
    SIS --> UC13
    SIS --> UC15
```

## 4. Descricoes dos casos de uso

### UC01 - Consultar painel

| Campo | Descricao |
|---|---|
| Ator principal | Administrador |
| Objetivo | Apresentar um resumo geral e os proximos eventos ativos. |
| Pre-condicao | O banco de dados deve estar iniciado e acessivel. |
| Fluxo principal | 1. O ator acessa a pagina inicial. 2. O sistema consulta os totais de alunos, eventos e inscricoes. 3. O sistema consulta os cinco proximos eventos ativos. 4. O sistema apresenta os totais e os eventos. |
| Fluxo alternativo | Nao existem eventos proximos; o sistema apresenta a pagina sem registros futuros. |
| Pos-condicao | Os dados resumidos sao exibidos ao ator. |

### UC02 - Gerenciar alunos

| Campo | Descricao |
|---|---|
| Ator principal | Administrador |
| Objetivo | Disponibilizar as operacoes de cadastro, consulta, edicao e exclusao de alunos. |
| Pre-condicao | O banco de dados deve estar acessivel. |
| Fluxo principal | 1. O ator acessa a pagina de alunos. 2. O sistema lista os alunos cadastrados. 3. O ator escolhe cadastrar, editar ou excluir um aluno. 4. O sistema executa a operacao escolhida. |
| Pos-condicao | A lista de alunos reflete as operacoes realizadas. |

### UC03 - Cadastrar aluno

| Campo | Descricao |
|---|---|
| Ator principal | Administrador |
| Objetivo | Registrar um novo aluno no sistema. |
| Dados de entrada | Nome, e-mail e curso. |
| Fluxo principal | 1. O ator seleciona a opcao de novo aluno. 2. O sistema apresenta o formulario com os cursos cadastrados. 3. O ator informa os dados e confirma. 4. O sistema valida o curso e cadastra o aluno. 5. O sistema redireciona para a listagem. |
| Fluxo alternativo | O curso selecionado e invalido ou o e-mail ja esta registrado. O sistema informa a invalidez ou a duplicidade. |
| Pos-condicao | Um novo aluno fica disponivel para inscricoes. |

### UC04 - Consultar alunos

| Campo | Descricao |
|---|---|
| Ator principal | Administrador |
| Objetivo | Visualizar os alunos cadastrados. |
| Fluxo principal | 1. O ator acessa a listagem de alunos. 2. O sistema consulta e apresenta nome, e-mail e curso de cada aluno. |
| Fluxo alternativo | Nao existem alunos cadastrados; o sistema apresenta uma listagem vazia. |

### UC05 - Editar aluno

| Campo | Descricao |
|---|---|
| Ator principal | Administrador |
| Objetivo | Alterar os dados de um aluno existente. |
| Dados de entrada | Nome, e-mail e curso. |
| Fluxo principal | 1. O ator escolhe editar um aluno. 2. O sistema apresenta o formulario preenchido. 3. O ator altera os dados e confirma. 4. O sistema valida o curso e atualiza o registro. 5. O sistema redireciona para a listagem. |
| Fluxo alternativo | O aluno nao existe ou os dados entram em conflito com uma restricao. O sistema apresenta uma mensagem de erro. |
| Pos-condicao | Os dados atualizados ficam persistidos. |

### UC06 - Excluir aluno

| Campo | Descricao |
|---|---|
| Ator principal | Administrador |
| Objetivo | Remover um aluno do sistema. |
| Pre-condicao | O aluno deve estar cadastrado. |
| Fluxo principal | 1. O ator solicita a exclusao do aluno. 2. O sistema exclui o aluno e suas inscricoes. 3. O sistema redireciona para a listagem. |
| Pos-condicao | O aluno e as suas inscricoes sao removidos. |

### UC07 - Gerenciar eventos

| Campo | Descricao |
|---|---|
| Ator principal | Administrador |
| Objetivo | Disponibilizar as operacoes de cadastro, consulta, edicao e exclusao de eventos. |
| Pre-condicao | O banco de dados deve estar acessivel. |
| Fluxo principal | 1. O ator acessa a pagina de eventos. 2. O sistema lista os eventos cadastrados. 3. O ator escolhe cadastrar, editar ou excluir um evento. 4. O sistema executa a operacao escolhida. |
| Pos-condicao | A lista de eventos reflete as operacoes realizadas. |

### UC08 - Cadastrar evento

| Campo | Descricao |
|---|---|
| Ator principal | Administrador |
| Objetivo | Registrar um evento academico. |
| Dados de entrada | Titulo, descricao, tipo, data, quantidade de vagas e status. |
| Fluxo principal | 1. O ator seleciona novo evento. 2. O sistema apresenta o formulario. 3. O ator informa os dados e confirma. 4. O sistema cadastra o evento. 5. O sistema redireciona para a listagem. |
| Fluxo alternativo | Os dados obrigatorios nao sao informados ou sao invalidos. O sistema impede o cadastro e informa o problema. |
| Pos-condicao | O evento fica disponivel para consultas e inscricoes. |

### UC09 - Consultar eventos

| Campo | Descricao |
|---|---|
| Ator principal | Administrador ou aluno |
| Objetivo | Visualizar os eventos academicos cadastrados. |
| Fluxo principal | 1. O ator acessa a listagem de eventos. 2. O sistema consulta e apresenta os eventos com titulo, tipo, data, vagas e status. |
| Fluxo alternativo | Nao existem eventos cadastrados; o sistema apresenta uma listagem vazia. |

### UC10 - Editar evento

| Campo | Descricao |
|---|---|
| Ator principal | Administrador |
| Objetivo | Alterar os dados de um evento. |
| Dados de entrada | Titulo, descricao, tipo, data, quantidade de vagas e status. |
| Fluxo principal | 1. O ator escolhe editar um evento. 2. O sistema apresenta o formulario preenchido. 3. O ator altera os dados e confirma. 4. O sistema atualiza o evento. 5. O sistema redireciona para a listagem. |
| Fluxo alternativo | O evento nao existe ou os dados sao invalidos. O sistema apresenta uma mensagem de erro. |
| Pos-condicao | Os dados atualizados ficam persistidos. |

### UC11 - Excluir evento

| Campo | Descricao |
|---|---|
| Ator principal | Administrador |
| Objetivo | Remover um evento do sistema. |
| Pre-condicao | O evento deve estar cadastrado. |
| Fluxo principal | 1. O ator solicita a exclusao do evento. 2. O sistema exclui o evento e suas inscricoes. 3. O sistema redireciona para a listagem. |
| Pos-condicao | O evento e suas inscricoes sao removidos. |

### UC12 - Gerenciar inscricoes

| Campo | Descricao |
|---|---|
| Ator principal | Administrador |
| Objetivo | Disponibilizar as operacoes relacionadas as inscricoes dos alunos. |
| Pre-condicao | Devem existir alunos e eventos cadastrados. |
| Fluxo principal | 1. O ator acessa a pagina de inscricoes. 2. O sistema lista as inscricoes existentes. 3. O ator pode realizar uma nova inscricao, atualizar a participacao ou cancelar uma inscricao. |
| Pos-condicao | Os registros de inscricao refletem as operacoes realizadas. |

### UC13 - Realizar inscricao

| Campo | Descricao |
|---|---|
| Ator principal | Aluno; Administrador |
| Objetivo | Vincular um aluno a um evento. |
| Dados de entrada | Identificador do aluno e identificador do evento. |
| Fluxo principal | 1. O ator acessa o formulario de nova inscricao. 2. O sistema apresenta os alunos e eventos disponiveis. 3. O ator seleciona o aluno e o evento. 4. O sistema verifica se o evento existe. 5. O sistema verifica a quantidade de vagas. 6. O sistema registra a inscricao com presenca `Pendente`. 7. O sistema redireciona para a listagem. |
| Fluxo alternativo A | O evento nao existe: o sistema informa que o evento nao foi encontrado. |
| Fluxo alternativo B | O evento atingiu a capacidade: o sistema impede a inscricao e informa que nao existem vagas. |
| Fluxo alternativo C | O mesmo aluno ja esta inscrito no evento: o sistema impede o cadastro pela restricao de unicidade. |
| Pos-condicao | Existe uma nova inscricao vinculando o aluno ao evento. |

### UC14 - Consultar inscricoes

| Campo | Descricao |
|---|---|
| Ator principal | Administrador ou aluno |
| Objetivo | Consultar inscricoes e seus dados de participacao. |
| Fluxo principal | 1. O ator acessa a listagem de inscricoes. 2. O sistema apresenta aluno, e-mail, evento, tipo, data e situacao da presenca. |
| Fluxo alternativo | Nao existem inscricoes; o sistema apresenta uma listagem vazia. |

### UC15 - Atualizar presenca

| Campo | Descricao |
|---|---|
| Ator principal | Administrador |
| Objetivo | Registrar a participacao de um aluno em um evento. |
| Dados de entrada | Estado da presenca: Pendente, Presente ou Ausente. |
| Fluxo principal | 1. O ator seleciona a inscricao. 2. O sistema apresenta a opcao de presenca. 3. O ator informa o novo estado e confirma. 4. O sistema atualiza o campo de participacao. 5. O sistema redireciona para a listagem. |
| Fluxo alternativo | O valor informado nao pode ser processado; o sistema informa que nao foi possivel atualizar a participacao. |
| Pos-condicao | A situacao da presenca fica atualizada. |

### UC16 - Cancelar inscricao

| Campo | Descricao |
|---|---|
| Ator principal | Administrador ou aluno |
| Objetivo | Remover a participacao de um aluno em um evento. |
| Pre-condicao | A inscricao deve existir. |
| Fluxo principal | 1. O ator solicita o cancelamento. 2. O sistema exclui o registro da inscricao. 3. O sistema redireciona para a listagem. |
| Pos-condicao | A vaga utilizada pela inscricao fica novamente disponivel no evento. |

## 5. Regras de negocio

| Codigo | Regra |
|---|---|
| RN01 | O e-mail do aluno deve ser unico. |
| RN02 | Um aluno nao pode ser inscrito duas vezes no mesmo evento. |
| RN03 | A inscricao so pode ser criada se houver vaga disponivel no evento. |
| RN04 | A presenca inicial de uma inscricao deve ser `Pendente`. |
| RN05 | Os estados permitidos para presenca sao `Pendente`, `Presente` e `Ausente`. |
| RN06 | Ao excluir um aluno, suas inscricoes devem ser removidas. |
| RN07 | Ao excluir um evento, suas inscricoes devem ser removidas. |
| RN08 | O painel deve listar somente eventos ativos e com data igual ou posterior a data atual. |
