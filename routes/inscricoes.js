const express = require("express");
const controller = require("../controllers/inscricaoController");

const router = express.Router();

router.get("/", controller.listar);
router.get("/nova", controller.formularioNovo);
router.post("/nova", controller.criar);
router.post("/:id/presenca", controller.atualizarPresenca);
router.post("/:id/excluir", controller.excluir);

module.exports = router;
