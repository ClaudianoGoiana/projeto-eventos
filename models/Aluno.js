const db = require("../config/db");

const Aluno = {
  listar() {
    return db.query("SELECT * FROM alunos ORDER BY nome");
  },

  buscarPorId(id) {
    return db.query("SELECT * FROM alunos WHERE id = ?", [id]);
  },

  criar(dados) {
    return db.query(
      "INSERT INTO alunos (nome, email, curso) VALUES (?, ?, ?)",
      [dados.nome, dados.email, dados.curso]
    );
  },

  atualizar(id, dados) {
    return db.query(
      "UPDATE alunos SET nome = ?, email = ?, curso = ? WHERE id = ?",
      [dados.nome, dados.email, dados.curso, id]
    );
  },

  excluir(id) {
    return db.query("DELETE FROM alunos WHERE id = ?", [id]);
  }
};

module.exports = Aluno;
