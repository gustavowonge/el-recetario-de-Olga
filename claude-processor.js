const Anthropic = require("@anthropic-ai/sdk");

const client = new Anthropic();

const procesarRecetaConClaude = async (textoReceta) => {
  const prompt = `Convierte este texto de receta en JSON estructurado. Si faltan cantidades específicas, ESTIMA RAZONABLEMENTE basado en la receta.

ESTRUCTURA JSON REQUERIDA (responde SOLO JSON, sin markdown):
{
  "id": "slug-unico-minusculas-con-guiones",
  "nombre": "Nombre de la Receta",
  "descripcion": "Breve descripción",
  "porciones": número,
  "tiempo_prep_minutos": número,
  "tiempo_coccion_minutos": número,
  "tiempo_total_minutos": número,
  "ingredientes": [
    {
      "nombre": "...",
      "cantidad": número,
      "unidad": "g|ml|cucharada|taza|unidad|etc",
      "notas": "opcional",
      "seccion": "opcional: salsa roja, salsa blanca, etc"
    }
  ],
  "pasos": [
    {
      "numero": 1,
      "titulo": "Título corto",
      "instruccion": "Instrucción detallada",
      "tiempo_minutos": número
    }
  ],
  "notas": ["nota 1", "nota 2"],
  "temperatura_horno": null o número,
  "temperatura_unidad": "celsius" o null,
  "metodo_coccion": "estufa|horno|crudo|etc"
}

REGLAS:
- id: slug único, sin espacios, minúsculas, máximo 30 caracteres
- porciones: estimar si no está claro
- tiempo_total_minutos = tiempo_prep + tiempo_coccion
- ingredientes: ser específico con cantidades (estimar si falta)
- pasos: numerados, claros, con tiempos estimados
- notas: consejos prácticos de la receta
- temperatura_horno: solo si se usa horno
- metodo_coccion: el principal

TEXTO DE RECETA:
${textoReceta}`;

  try {
    const message = await client.messages.create({
      model: "claude-3-5-sonnet-20241022",
      max_tokens: 2000,
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    const respuesta = message.content[0].text;
    
    // Limpiar markdown si existe
    let jsonLimpio = respuesta
      .replace(/```json\n/g, '')
      .replace(/```\n/g, '')
      .replace(/```/g, '')
      .trim();

    const receta = JSON.parse(jsonLimpio);
    return receta;
  } catch (error) {
    console.error('Error procesando con Claude:', error.message);
    throw new Error('No se pudo procesar la receta con Claude');
  }
};

module.exports = { procesarRecetaConClaude };
