const Inscricao = require("../models/Inscricao");
const Aluno = require("../models/Aluno");
const Evento = require("../models/Evento");

async function listar(req, res) {
  try {
    const [inscricoes] = await Inscricao.listar();
    res.render("inscricoes/listar", { inscricoes });
  } catch (error) {
    console.error(error);
    res.status(500).send("Erro ao listar inscrições.");
  }
}

async function formularioNovo(req, res) {
  try {
    const [alunos] = await Aluno.listar();
    const [eventos] = await Evento.listar();
    res.render("inscricoes/formulario", { alunos, eventos });
  } catch (error) {
    console.error(error);
    res.status(500).send("Erro ao abrir o formulário.");
  }
}

async function criar(req, res) {
  try {
    const [evento] = await Evento.buscarPorId(req.body.evento_id);
    if (evento.length === 0) return res.status(400).send("Evento não encontrado.");

    const [quantidade] = await Inscricao.contarPorEvento(req.body.evento_id);
    if (quantidade[0].total >= evento[0].vagas) {
      return res.status(400).send("Este evento não possui vagas disponíveis.");
    }

    await Inscricao.criar(req.body);
    res.redirect("/inscricoes");
  } catch (error) {
    console.error(error);
    res.status(400).send("Não foi possível realizar a inscrição. Verifique se ela já existe.");
  }
}

async function atualizarPresenca(req, res) {
  try {
    await Inscricao.atualizarPresenca(req.params.id, req.body.presenca);
    res.redirect("/inscricoes");
  } catch (error) {
    console.error(error);
    res.status(400).send("Não foi possível atualizar a participação.");
  }
}

async function excluir(req, res) {
  try {
    await Inscricao.excluir(req.params.id);
    res.redirect("/inscricoes");
  } catch (error) {
    console.error(error);
    res.status(500).send("Erro ao cancelar a inscrição.");
  }
}

module.exports = { listar, formularioNovo, criar, atualizarPresenca, excluir };
