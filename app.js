const path = require("path");
const express = require("express");
const { engine } = require("express-handlebars");
const db = require("./config/db");

const alunoRoutes = require("./routes/alunos");
const alunoController = require("./controllers/alunoController");
const eventoRoutes = require("./routes/eventos");
const inscricaoRoutes = require("./routes/inscricoes");

const app = express();
const PORT = 3000;

// Configurações básicas do Express.
app.engine("handlebars", engine({
  defaultLayout: "main",
  layoutsDir: path.join(__dirname, "views", "layouts"),
  helpers: {
    eq: (valor1, valor2) => valor1 === valor2
  }
}));
app.set("view engine", "handlebars");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.use("/alunos", alunoRoutes);
app.use("/eventos", eventoRoutes);
app.use("/inscricoes", inscricaoRoutes);

// Rotas diretas garantem o acesso à área de alunos.
app.get("/alunos", alunoController.listar);
app.get("/alunos/novo", alunoController.formularioNovo);
app.post("/alunos/novo", alunoController.criar);
app.get("/alunos/:id/editar", alunoController.formularioEditar);
app.post("/alunos/:id/editar", alunoController.atualizar);
app.post("/alunos/:id/excluir", alunoController.excluir);

// Página inicial: mostra alguns números simples do sistema.
app.get("/", async (req, res) => {
  try {
    const [alunos] = await db.query("SELECT COUNT(*) AS total FROM alunos");
    const [eventos] = await db.query("SELECT COUNT(*) AS total FROM eventos");
    const [inscricoes] = await db.query("SELECT COUNT(*) AS total FROM inscricoes");
    const [proximos] = await db.query(
      "SELECT * FROM eventos WHERE data_evento >= CURDATE() AND status = 'Ativo' ORDER BY data_evento ASC LIMIT 5"
    );

    res.render("home", {
      totais: {
        alunos: alunos[0].total,
        eventos: eventos[0].total,
        inscricoes: inscricoes[0].total
      },
      proximos
    });
  } catch (error) {
    console.error(error);
    res.status(500).send("Erro ao carregar a página inicial.");
  }
});

async function iniciar() {
  try {
    await db.inicializar();
    app.listen(PORT, () => {
      console.log(`Sistema executando em http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Não foi possível iniciar o sistema:");
    console.error(`Código: ${error.code || "desconhecido"}`);
    console.error(error.message || "Verifique se o MySQL está iniciado.");
  }
}

iniciar();
