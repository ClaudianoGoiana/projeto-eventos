const Aluno = require("../models/Aluno");

async function listar(req, res) {
  try {
    const [alunos] = await Aluno.listar();
    res.render("alunos/listar", { alunos });
  } catch (error) {
    console.error(error);
    res.status(500).send("Erro ao listar alunos.");
  }
}

async function formularioNovo(req, res) {
  res.render("alunos/formulario", { aluno: null, acao: "/alunos/novo" });
}

async function criar(req, res) {
  try {
    await Aluno.criar(req.body);
    res.redirect("/alunos");
  } catch (error) {
    console.error(error);
    res.status(400).send("Não foi possível cadastrar o aluno. Verifique o e-mail.");
  }
}

async function formularioEditar(req, res) {
  try {
    const [alunos] = await Aluno.buscarPorId(req.params.id);
    if (alunos.length === 0) return res.status(404).send("Aluno não encontrado.");
    res.render("alunos/formulario", {
      aluno: alunos[0],
      acao: `/alunos/${alunos[0].id}/editar`
    });
  } catch (error) {
    console.error(error);
    res.status(500).send("Erro ao abrir o aluno.");
  }
}

async function atualizar(req, res) {
  try {
    await Aluno.atualizar(req.params.id, req.body);
    res.redirect("/alunos");
  } catch (error) {
    console.error(error);
    res.status(400).send("Não foi possível atualizar o aluno.");
  }
}

async function excluir(req, res) {
  try {
    await Aluno.excluir(req.params.id);
    res.redirect("/alunos");
  } catch (error) {
    console.error(error);
    res.status(500).send("Erro ao excluir o aluno.");
  }
}

module.exports = { listar, formularioNovo, criar, formularioEditar, atualizar, excluir };
