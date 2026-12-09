const path = require('path');
const sqlite3 = require('sqlite3').verbose();

const dbPath = path.resolve(__dirname, 'pulsevida.sqlite');
const db = new sqlite3.Database(dbPath);

function run(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
      if (err) reject(err);
      else resolve({ id: this.lastID, changes: this.changes });
    });
  });
}

function get(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) reject(err);
      else resolve(row);
    });
  });
}

function all(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
}

async function initDb() {
  await run(`PRAGMA foreign_keys = ON;`);
  await run(`
    CREATE TABLE IF NOT EXISTS pacientes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      senha TEXT NOT NULL,
      data_nascimento TEXT,
      telefone TEXT,
      sexo TEXT,
      historico_clinico TEXT,
      criado_em TEXT DEFAULT (datetime('now', 'localtime'))
    );
  `);
  await run(`
    CREATE TABLE IF NOT EXISTS pressoes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      paciente_id INTEGER NOT NULL,
      sistolica INTEGER NOT NULL,
      diastolica INTEGER NOT NULL,
      frequencia_cardiaca INTEGER,
      classificacao TEXT NOT NULL,
      contexto TEXT,
      observacao TEXT,
      data_hora TEXT DEFAULT (datetime('now', 'localtime')),
      FOREIGN KEY (paciente_id) REFERENCES pacientes(id) ON DELETE CASCADE
    );
  `);
}

module.exports = { db, run, get, all, initDb };
