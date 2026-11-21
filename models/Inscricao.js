const db = require("../config/db");

const Inscricao = {
  listar() {
    return db.query(`
      SELECT i.id, i.presenca, u.nome AS aluno, u.email,
             e.titulo AS evento, e.tipo, e.data_evento
      FROM inscricoes i
      JOIN alunos u ON u.id = i.aluno_id
      JOIN eventos e ON e.id = i.evento_id
      ORDER BY e.data_evento ASC, u.nome ASC
    `);
  },

  buscarPorId(id) {
    return db.query("SELECT * FROM inscricoes WHERE id = ?", [id]);
  },

  criar(dados) {
    return db.query(
      "INSERT INTO inscricoes (aluno_id, evento_id, presenca) VALUES (?, ?, ?)",
      [dados.aluno_id, dados.evento_id, dados.presenca || "Pendente"]
    );
  },

  atualizarPresenca(id, presenca) {
    return db.query("UPDATE inscricoes SET presenca = ? WHERE id = ?", [presenca, id]);
  },

  excluir(id) {
    return db.query("DELETE FROM inscricoes WHERE id = ?", [id]);
  },

  contarPorEvento(eventoId) {
    return db.query("SELECT COUNT(*) AS total FROM inscricoes WHERE evento_id = ?", [eventoId]);
  }
};

module.exports = Inscricao;
