const express = require("express");
const controller = require("../controllers/eventoController");

const router = express.Router();

router.get("/", controller.listar);
router.get("/novo", controller.formularioNovo);
router.post("/novo", controller.criar);
router.get("/:id/editar", controller.formularioEditar);
router.post("/:id/editar", controller.atualizar);
router.post("/:id/excluir", controller.excluir);

module.exports = router;
