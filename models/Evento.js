const db = require("../config/db");

const Evento = {
  listar() {
    return db.query("SELECT * FROM eventos ORDER BY data_evento ASC");
  },

  buscarPorId(id) {
    return db.query("SELECT * FROM eventos WHERE id = ?", [id]);
  },

  criar(dados) {
    return db.query(
      "INSERT INTO eventos (titulo, descricao, tipo, data_evento, vagas, status) VALUES (?, ?, ?, ?, ?, ?)",
      [dados.titulo, dados.descricao, dados.tipo, dados.data_evento, dados.vagas, dados.status]
    );
  },

  atualizar(id, dados) {
    return db.query(
      "UPDATE eventos SET titulo = ?, descricao = ?, tipo = ?, data_evento = ?, vagas = ?, status = ? WHERE id = ?",
      [dados.titulo, dados.descricao, dados.tipo, dados.data_evento, dados.vagas, dados.status, id]
    );
  },

  excluir(id) {
    return db.query("DELETE FROM eventos WHERE id = ?", [id]);
  }
};

module.exports = Evento;
