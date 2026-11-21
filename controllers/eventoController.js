const Evento = require("../models/Evento");

async function listar(req, res) {
  try {
    const [eventos] = await Evento.listar();
    res.render("eventos/listar", { eventos });
  } catch (error) {
    console.error(error);
    res.status(500).send("Erro ao listar eventos.");
  }
}

async function formularioNovo(req, res) {
  res.render("eventos/formulario", { evento: null, acao: "/eventos/novo" });
}

async function criar(req, res) {
  try {
    await Evento.criar(req.body);
    res.redirect("/eventos");
  } catch (error) {
    console.error(error);
    res.status(400).send("Não foi possível cadastrar o evento.");
  }
}

async function formularioEditar(req, res) {
  try {
    const [eventos] = await Evento.buscarPorId(req.params.id);
    if (eventos.length === 0) return res.status(404).send("Evento não encontrado.");

    const evento = eventos[0];
    if (evento.data_evento instanceof Date) {
      evento.data_evento = evento.data_evento.toISOString().substring(0, 10);
    }

    res.render("eventos/formulario", {
      evento,
      acao: `/eventos/${evento.id}/editar`
    });
  } catch (error) {
    console.error(error);
    res.status(500).send("Erro ao abrir o evento.");
  }
}

async function atualizar(req, res) {
  try {
    await Evento.atualizar(req.params.id, req.body);
    res.redirect("/eventos");
  } catch (error) {
    console.error(error);
    res.status(400).send("Não foi possível atualizar o evento.");
  }
}

async function excluir(req, res) {
  try {
    await Evento.excluir(req.params.id);
    res.redirect("/eventos");
  } catch (error) {
    console.error(error);
    res.status(500).send("Erro ao excluir o evento.");
  }
}

module.exports = { listar, formularioNovo, criar, formularioEditar, atualizar, excluir };
