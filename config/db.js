const path = require("path");
const mysql = require("mysql2/promise");

require("dotenv").config({
  path: path.resolve(__dirname, "../../.env")
});

const configuracao = {
  host: process.env.MYSQL_HOST || "127.0.0.1",
  port: Number(process.env.MYSQL_PORT || 3305),
  user: process.env.MYSQL_USER || "root",
  password: process.env.MYSQL_PASSWORD
};

let conexao;

async function inicializar() {
  // Primeiro conecta sem selecionar o banco, pois ele pode ainda não existir.
  const servidor = await mysql.createConnection(configuracao);
  await servidor.query("CREATE DATABASE IF NOT EXISTS eventos_db");
  await servidor.end();

  conexao = await mysql.createPool({
    ...configuracao,
    database: "eventos_db",
    waitForConnections: true,
    connectionLimit: 10
  });

  const [tabelaUsuarios] = await conexao.query(
    "SELECT TABLE_NAME FROM information_schema.tables WHERE table_schema = 'eventos_db' AND table_name = 'usuarios'"
  );
  const [tabelaAlunos] = await conexao.query(
    "SELECT TABLE_NAME FROM information_schema.tables WHERE table_schema = 'eventos_db' AND table_name = 'alunos'"
  );

  if (tabelaUsuarios.length > 0 && tabelaAlunos.length === 0) {
    await conexao.query("RENAME TABLE usuarios TO alunos");
  }

  await conexao.query(`
    CREATE TABLE IF NOT EXISTS alunos (
      id INT AUTO_INCREMENT PRIMARY KEY,
      nome VARCHAR(100) NOT NULL,
      email VARCHAR(100) NOT NULL UNIQUE,
      curso VARCHAR(100) NOT NULL
    )
  `);

  await conexao.query(`
    INSERT IGNORE INTO alunos (nome, email, curso) VALUES
    ('Ana Silva', 'ana@academico.edu', 'Ciência da Computação'),
    ('Bruno Souza', 'bruno@academico.edu', 'Ciência da Computação'),
    ('Carla Lima', 'carla@academico.edu', 'Sistemas de Informação')
  `);

  await conexao.query(`
    CREATE TABLE IF NOT EXISTS eventos (
      id INT AUTO_INCREMENT PRIMARY KEY,
      titulo VARCHAR(150) NOT NULL,
      descricao TEXT,
      tipo VARCHAR(50) NOT NULL,
      data_evento DATE NOT NULL,
      vagas INT NOT NULL DEFAULT 30,
      status VARCHAR(20) NOT NULL DEFAULT 'Ativo'
    )
  `);

  await conexao.query(`
    DELETE e1 FROM eventos e1
    JOIN eventos e2
      ON e2.id < e1.id
     AND e2.titulo = e1.titulo
     AND e2.tipo = e1.tipo
     AND e2.data_evento = e1.data_evento
     AND COALESCE(e2.descricao, '') = COALESCE(e1.descricao, '')
  `);

  await conexao.query(`
    INSERT INTO eventos (titulo, descricao, tipo, data_evento, vagas, status)
    SELECT dados.titulo, dados.descricao, dados.tipo, dados.data_evento, dados.vagas, dados.status
    FROM (
      SELECT 'Introdução à Inteligência Artificial' AS titulo,
             'Palestra sobre conceitos básicos de IA.' AS descricao,
             'Palestra' AS tipo,
             '2026-12-05' AS data_evento,
             50 AS vagas,
             'Ativo' AS status
      UNION ALL
      SELECT 'Git e GitHub na prática',
             'Minicurso sobre versionamento de código.',
             'Minicurso',
             '2026-12-10',
             30,
             'Ativo'
      UNION ALL
      SELECT 'Workshop de Desenvolvimento Web',
             'Construção de uma página web completa.',
             'Workshop',
             '2026-11-27',
             25,
             'Ativo'
    ) AS dados
    WHERE NOT EXISTS (
      SELECT 1
      FROM eventos existentes
      WHERE existentes.titulo = dados.titulo
        AND existentes.tipo = dados.tipo
        AND existentes.data_evento = dados.data_evento
        AND COALESCE(existentes.descricao, '') = dados.descricao
    )
  `);

  await conexao.query(`
    CREATE TABLE IF NOT EXISTS inscricoes (
      id INT AUTO_INCREMENT PRIMARY KEY,
      aluno_id INT NOT NULL,
      evento_id INT NOT NULL,
      presenca VARCHAR(20) NOT NULL DEFAULT 'Pendente',
      FOREIGN KEY (aluno_id) REFERENCES alunos(id) ON DELETE CASCADE,
      FOREIGN KEY (evento_id) REFERENCES eventos(id) ON DELETE CASCADE,
      UNIQUE KEY inscricao_unica (aluno_id, evento_id)
    )
  `);

  const [colunaUsuario] = await conexao.query(
    "SELECT COLUMN_NAME FROM information_schema.columns WHERE table_schema = 'eventos_db' AND table_name = 'inscricoes' AND column_name = 'usuario_id'"
  );
  if (colunaUsuario.length > 0) {
    const [chavesEstrangeiras] = await conexao.query(`
      SELECT rc.constraint_name
      FROM information_schema.referential_constraints rc
      JOIN information_schema.key_column_usage kcu
        ON kcu.constraint_schema = rc.constraint_schema
       AND kcu.constraint_name = rc.constraint_name
       AND kcu.table_name = rc.table_name
      WHERE kcu.table_schema = 'eventos_db'
        AND kcu.table_name = 'inscricoes'
        AND kcu.column_name = 'usuario_id'
    `);
    for (const chave of chavesEstrangeiras) {
      const nomeDaChave = chave.CONSTRAINT_NAME || chave.constraint_name;
      if (!nomeDaChave) continue;
      const nomeSeguro = nomeDaChave.replace(/`/g, "``");
      await conexao.query(`ALTER TABLE inscricoes DROP FOREIGN KEY \`${nomeSeguro}\``);
    }
    await conexao.query("ALTER TABLE inscricoes CHANGE usuario_id aluno_id INT NOT NULL");
  }

  const [chaveUnica] = await conexao.query(`
    SELECT constraint_name
    FROM information_schema.table_constraints
    WHERE table_schema = 'eventos_db'
      AND table_name = 'inscricoes'
      AND constraint_name = 'inscricao_unica'
  `);
  if (chaveUnica.length === 0) {
    await conexao.query(
      "ALTER TABLE inscricoes ADD UNIQUE KEY inscricao_unica (aluno_id, evento_id)"
    );
  }
}

module.exports = {
  inicializar,
  query: (...argumentos) => conexao.query(...argumentos)
};
