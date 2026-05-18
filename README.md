# El Recetario de Olga - Backend

Backend Node.js + Express + SQLite para gestionar recetas con integración de Claude API.

## Setup local

1. **Clonar/descargar el proyecto**
```bash
cd recetario-backend
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar variables de entorno**
Crear archivo `.env` con:
```
DATABASE_URL=recetario.db
PORT=3001
ANTHROPIC_API_KEY=sk-ant-xxxxxxxxxxxx
```

Obtener API key en: https://console.anthropic.com/keys

4. **Cargar recetas iniciales**
```bash
npm run seed
```

5. **Iniciar servidor**
```bash
npm start
```

Servidor activo en `http://localhost:3001`

---

## Endpoints

### GET /api/recetas
Lista todas las recetas

**Respuesta:**
```json
[
  {
    "id": "lasana-de-olga",
    "nombre": "Lasaña de Olga",
    "descripcion": "...",
    "porciones": 8,
    "tiempo_total_minutos": 90
  }
]
```

### GET /api/recetas/:id
Detalle completo de una receta (ingredientes, pasos, notas)

**Parámetros:**
- `id`: ID de la receta (e.g., `lasana-de-olga`)

**Respuesta:**
```json
{
  "id": "lasana-de-olga",
  "nombre": "Lasaña de Olga",
  "porciones": 8,
  "ingredientes": [...],
  "pasos": [...],
  "notas": [...]
}
```

### POST /api/recetas/procesar
Procesa texto con Claude y retorna JSON estructurado para verificación

**Body:**
```json
{
  "texto": "Pon a sancochar un kilo de tomate con cebolla, ajo, sal..."
}
```

**Respuesta:**
```json
{
  "preview": {
    "id": "salsa-tomate",
    "nombre": "Salsa de Tomate",
    "ingredientes": [...],
    "pasos": [...]
  },
  "mensaje": "Verifica la receta antes de guardar"
}
```

### POST /api/recetas
Guarda una receta (después de verificación)

**Body:** Receta procesada (igual a la respuesta de `/procesar`)

**Respuesta:**
```json
{
  "id": "salsa-tomate",
  "mensaje": "Receta guardada"
}
```

### PUT /api/recetas/:id
Actualiza una receta existente

**Body:** Receta con cambios

### DELETE /api/recetas/:id
Elimina una receta

### GET /api/lista-compras
Genera lista de compras agrupada

**Parámetros (opcional):**
- `recetas=id1,id2,id3` - Si se omite, agrupa TODAS las recetas

**Respuesta:**
```json
[
  {
    "nombre": "carne molida",
    "cantidad": 1500,
    "unidad": "g"
  },
  {
    "nombre": "tomate",
    "cantidad": 2600,
    "unidad": "g"
  }
]
```

### GET /health
Health check

---

## Deploy en Railway

1. **Crear cuenta en Railway** (railway.app)

2. **Conectar repo de GitHub** (o subir código)

3. **Crear nuevo proyecto**
   - Railway detecta Node.js automáticamente
   - Configura variables de entorno:
     ```
     ANTHROPIC_API_KEY=sk-ant-xxx
     PORT=3001
     ```

4. **Deploy automático** (cada push a main)

Railway proporciona URL pública: `https://tu-proyecto.railway.app`

---

## Estructura

```
recetario-backend/
├── server.js           # Servidor Express + endpoints
├── db.js               # Inicialización SQLite
├── queries.js          # Funciones de BD
├── claude-processor.js # Integración Claude API
├── seed.js             # Script para cargar recetas iniciales
├── .env                # Variables de entorno
└── package.json
```

---

## Tecnologías

- **Express.js** - Framework HTTP
- **SQLite3** - Base de datos ligera
- **Anthropic Claude** - Procesamiento de recetas
- **CORS** - Permitir requests desde frontend
- **Dotenv** - Gestión de variables de entorno

---

## Notas

- La BD se crea automáticamente al iniciar
- El seed carga las 4 recetas de prueba
- Claude procesa ingredientes, pasos y notas automáticamente
- Se puede escalar a múltiples usuarios agregando tabla de usuarios
