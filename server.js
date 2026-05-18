require('dotenv').config();
const express = require('express');
const cors = require('cors');
const {
  agregarReceta,
  obtenerRecetas,
  obtenerReceta,
  generarListaCompras,
  actualizarReceta,
  eliminarReceta,
} = require('./queries');
const { procesarRecetaConClaude } = require('./claude-processor');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// ============ ENDPOINTS ============

// GET /api/recetas - Obtener lista de todas las recetas
app.get('/api/recetas', async (req, res) => {
  try {
    const recetas = await obtenerRecetas();
    res.json(recetas);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/recetas/:id - Obtener detalle completo de una receta
app.get('/api/recetas/:id', async (req, res) => {
  try {
    const receta = await obtenerReceta(req.params.id);
    if (!receta) {
      return res.status(404).json({ error: 'Receta no encontrada' });
    }
    res.json(receta);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/recetas/procesar - Procesar texto con Claude y retornar JSON para verificación
app.post('/api/recetas/procesar', async (req, res) => {
  try {
    const { texto } = req.body;
    if (!texto) {
      return res.status(400).json({ error: 'Se requiere el campo "texto"' });
    }

    const recetaProcesada = await procesarRecetaConClaude(texto);
    res.json({
      preview: recetaProcesada,
      mensaje: 'Verifica la receta antes de guardar',
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/recetas - Guardar una receta (después de verificación)
app.post('/api/recetas', async (req, res) => {
  try {
    const receta = req.body;

    // Validaciones básicas
    if (!receta.id || !receta.nombre) {
      return res.status(400).json({ error: 'id y nombre son obligatorios' });
    }

    await agregarReceta(receta);
    res.status(201).json({ id: receta.id, mensaje: 'Receta guardada' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/recetas/:id - Actualizar una receta
app.put('/api/recetas/:id', async (req, res) => {
  try {
    const receta = req.body;
    const result = await actualizarReceta(req.params.id, receta);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/recetas/:id - Eliminar una receta
app.delete('/api/recetas/:id', async (req, res) => {
  try {
    const result = await eliminarReceta(req.params.id);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/lista-compras - Generar lista de compras
// Parámetro opcional: ?recetas=id1,id2,id3 (si no se pasa, agrupa TODAS)
app.get('/api/lista-compras', async (req, res) => {
  try {
    const { recetas } = req.query;
    const idsRecetas = recetas ? recetas.split(',') : null;

    const lista = await generarListaCompras(idsRecetas);
    res.json(lista);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`✓ Servidor en http://localhost:${PORT}`);
  console.log(`✓ POST /api/recetas/procesar - Procesar texto con Claude`);
  console.log(`✓ GET /api/recetas - Obtener lista`);
  console.log(`✓ GET /api/recetas/:id - Detalle`);
  console.log(`✓ POST /api/recetas - Guardar`);
  console.log(`✓ PUT /api/recetas/:id - Actualizar`);
  console.log(`✓ DELETE /api/recetas/:id - Eliminar`);
  console.log(`✓ GET /api/lista-compras - Lista de compras`);
});
