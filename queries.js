const db = require('./db');

// AGREGAR RECETA COMPLETA (receta + ingredientes + pasos + notas)
const agregarReceta = (receta) => {
  return new Promise((resolve, reject) => {
    db.serialize(() => {
      db.run(
        `INSERT INTO recetas (id, nombre, descripcion, porciones, tiempo_prep_minutos, tiempo_coccion_minutos, tiempo_total_minutos, temperatura_horno, temperatura_unidad, metodo_coccion)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          receta.id,
          receta.nombre,
          receta.descripcion,
          receta.porciones,
          receta.tiempo_prep_minutos,
          receta.tiempo_coccion_minutos,
          receta.tiempo_total_minutos,
          receta.temperatura_horno,
          receta.temperatura_unidad,
          receta.metodo_coccion,
        ],
        function (err) {
          if (err) {
            reject(err);
            return;
          }

          // Agregar ingredientes
          if (receta.ingredientes && receta.ingredientes.length > 0) {
            const stmt = db.prepare(
              `INSERT INTO ingredientes (receta_id, nombre, cantidad, unidad, notas, seccion)
               VALUES (?, ?, ?, ?, ?, ?)`
            );
            receta.ingredientes.forEach((ing) => {
              stmt.run([
                receta.id,
                ing.nombre,
                ing.cantidad,
                ing.unidad,
                ing.notas || null,
                ing.seccion || null,
              ]);
            });
            stmt.finalize();
          }

          // Agregar pasos
          if (receta.pasos && receta.pasos.length > 0) {
            const stmt = db.prepare(
              `INSERT INTO pasos (receta_id, numero, titulo, instruccion, tiempo_minutos)
               VALUES (?, ?, ?, ?, ?)`
            );
            receta.pasos.forEach((paso) => {
              stmt.run([
                receta.id,
                paso.numero,
                paso.titulo,
                paso.instruccion,
                paso.tiempo_minutos || null,
              ]);
            });
            stmt.finalize();
          }

          // Agregar notas
          if (receta.notas && receta.notas.length > 0) {
            const stmt = db.prepare(
              `INSERT INTO notas (receta_id, nota) VALUES (?, ?)`
            );
            receta.notas.forEach((nota) => {
              stmt.run([receta.id, nota]);
            });
            stmt.finalize();
          }

          resolve({ id: receta.id, nombre: receta.nombre });
        }
      );
    });
  });
};

// OBTENER TODAS LAS RECETAS (lista simple)
const obtenerRecetas = () => {
  return new Promise((resolve, reject) => {
    db.all(
      `SELECT id, nombre, descripcion, porciones, tiempo_total_minutos FROM recetas ORDER BY nombre`,
      (err, rows) => {
        if (err) reject(err);
        else resolve(rows || []);
      }
    );
  });
};

// OBTENER DETALLE DE UNA RECETA (con ingredientes, pasos, notas)
const obtenerReceta = (id) => {
  return new Promise((resolve, reject) => {
    db.get(
      `SELECT * FROM recetas WHERE id = ?`,
      [id],
      (err, receta) => {
        if (err) {
          reject(err);
          return;
        }
        if (!receta) {
          resolve(null);
          return;
        }

        // Obtener ingredientes
        db.all(
          `SELECT nombre, cantidad, unidad, notas, seccion FROM ingredientes WHERE receta_id = ? ORDER BY seccion, nombre`,
          [id],
          (err, ingredientes) => {
            if (err) {
              reject(err);
              return;
            }

            // Obtener pasos
            db.all(
              `SELECT numero, titulo, instruccion, tiempo_minutos FROM pasos WHERE receta_id = ? ORDER BY numero`,
              [id],
              (err, pasos) => {
                if (err) {
                  reject(err);
                  return;
                }

                // Obtener notas
                db.all(
                  `SELECT nota FROM notas WHERE receta_id = ? ORDER BY id`,
                  [id],
                  (err, notasRows) => {
                    if (err) {
                      reject(err);
                      return;
                    }

                    const notas = notasRows.map((n) => n.nota);

                    resolve({
                      ...receta,
                      ingredientes: ingredientes || [],
                      pasos: pasos || [],
                      notas: notas || [],
                    });
                  }
                );
              }
            );
          }
        );
      }
    );
  });
};

// GENERAR LISTA DE COMPRAS
const generarListaCompras = async (idsRecetas = null) => {
  return new Promise((resolve, reject) => {
    let query = `SELECT nombre, cantidad, unidad FROM ingredientes`;
    let params = [];

    if (idsRecetas && idsRecetas.length > 0) {
      const placeholders = idsRecetas.map(() => '?').join(',');
      query += ` WHERE receta_id IN (${placeholders})`;
      params = idsRecetas;
    }

    db.all(query, params, (err, rows) => {
      if (err) {
        reject(err);
        return;
      }

      // Agrupar y sumar por nombre + unidad
      const grouped = {};
      rows.forEach((item) => {
        const key = `${item.nombre}|${item.unidad || ''}`;
        if (!grouped[key]) {
          grouped[key] = {
            nombre: item.nombre,
            cantidad: 0,
            unidad: item.unidad,
          };
        }
        grouped[key].cantidad += item.cantidad || 0;
      });

      const lista = Object.values(grouped).sort((a, b) =>
        a.nombre.localeCompare(b.nombre)
      );

      resolve(lista);
    });
  });
};

// ACTUALIZAR RECETA
const actualizarReceta = (id, recetaActualizada) => {
  return new Promise((resolve, reject) => {
    db.serialize(() => {
      // Actualizar receta base
      db.run(
        `UPDATE recetas SET nombre = ?, descripcion = ?, porciones = ?, tiempo_prep_minutos = ?, tiempo_coccion_minutos = ?, tiempo_total_minutos = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?`,
        [
          recetaActualizada.nombre,
          recetaActualizada.descripcion,
          recetaActualizada.porciones,
          recetaActualizada.tiempo_prep_minutos,
          recetaActualizada.tiempo_coccion_minutos,
          recetaActualizada.tiempo_total_minutos,
          id,
        ],
        function (err) {
          if (err) {
            reject(err);
            return;
          }

          // Eliminar y reinsertaringredientes
          db.run(`DELETE FROM ingredientes WHERE receta_id = ?`, [id], (err) => {
            if (err) {
              reject(err);
              return;
            }

            if (
              recetaActualizada.ingredientes &&
              recetaActualizada.ingredientes.length > 0
            ) {
              const stmt = db.prepare(
                `INSERT INTO ingredientes (receta_id, nombre, cantidad, unidad, notas, seccion) VALUES (?, ?, ?, ?, ?, ?)`
              );
              recetaActualizada.ingredientes.forEach((ing) => {
                stmt.run([
                  id,
                  ing.nombre,
                  ing.cantidad,
                  ing.unidad,
                  ing.notas || null,
                  ing.seccion || null,
                ]);
              });
              stmt.finalize();
            }

            // Eliminar y reinsertar pasos
            db.run(`DELETE FROM pasos WHERE receta_id = ?`, [id], (err) => {
              if (err) {
                reject(err);
                return;
              }

              if (
                recetaActualizada.pasos &&
                recetaActualizada.pasos.length > 0
              ) {
                const stmt = db.prepare(
                  `INSERT INTO pasos (receta_id, numero, titulo, instruccion, tiempo_minutos) VALUES (?, ?, ?, ?, ?)`
                );
                recetaActualizada.pasos.forEach((paso) => {
                  stmt.run([
                    id,
                    paso.numero,
                    paso.titulo,
                    paso.instruccion,
                    paso.tiempo_minutos || null,
                  ]);
                });
                stmt.finalize();
              }

              // Eliminar y reinsertar notas
              db.run(`DELETE FROM notas WHERE receta_id = ?`, [id], (err) => {
                if (err) {
                  reject(err);
                  return;
                }

                if (
                  recetaActualizada.notas &&
                  recetaActualizada.notas.length > 0
                ) {
                  const stmt = db.prepare(
                    `INSERT INTO notas (receta_id, nota) VALUES (?, ?)`
                  );
                  recetaActualizada.notas.forEach((nota) => {
                    stmt.run([id, nota]);
                  });
                  stmt.finalize();
                }

                resolve({ id, mensaje: 'Receta actualizada' });
              });
            });
          });
        }
      );
    });
  });
};

// ELIMINAR RECETA
const eliminarReceta = (id) => {
  return new Promise((resolve, reject) => {
    db.run(`DELETE FROM recetas WHERE id = ?`, [id], function (err) {
      if (err) reject(err);
      else resolve({ id, mensaje: 'Receta eliminada' });
    });
  });
};

module.exports = {
  agregarReceta,
  obtenerRecetas,
  obtenerReceta,
  generarListaCompras,
  actualizarReceta,
  eliminarReceta,
};
