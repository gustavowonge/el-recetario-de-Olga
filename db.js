const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = process.env.DATABASE_URL || path.join(__dirname, 'recetario.db');
const db = new sqlite3.Database(dbPath);

// Schema
const initDB = () => {
  db.serialize(() => {
    // Tabla de recetas
    db.run(`
      CREATE TABLE IF NOT EXISTS recetas (
        id TEXT PRIMARY KEY,
        nombre TEXT NOT NULL UNIQUE,
        descripcion TEXT,
        porciones INTEGER,
        tiempo_prep_minutos INTEGER,
        tiempo_coccion_minutos INTEGER,
        tiempo_total_minutos INTEGER,
        temperatura_horno INTEGER,
        temperatura_unidad TEXT,
        metodo_coccion TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Tabla de ingredientes
    db.run(`
      CREATE TABLE IF NOT EXISTS ingredientes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        receta_id TEXT NOT NULL,
        nombre TEXT NOT NULL,
        cantidad REAL NOT NULL,
        unidad TEXT,
        notas TEXT,
        seccion TEXT,
        FOREIGN KEY(receta_id) REFERENCES recetas(id) ON DELETE CASCADE
      )
    `);

    // Tabla de pasos
    db.run(`
      CREATE TABLE IF NOT EXISTS pasos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        receta_id TEXT NOT NULL,
        numero INTEGER NOT NULL,
        titulo TEXT,
        instruccion TEXT NOT NULL,
        tiempo_minutos INTEGER,
        FOREIGN KEY(receta_id) REFERENCES recetas(id) ON DELETE CASCADE
      )
    `);

    // Tabla de notas
    db.run(`
      CREATE TABLE IF NOT EXISTS notas (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        receta_id TEXT NOT NULL,
        nota TEXT NOT NULL,
        FOREIGN KEY(receta_id) REFERENCES recetas(id) ON DELETE CASCADE
      )
    `);

    console.log('✓ Base de datos inicializada');
  });
};

initDB();

module.exports = db;
