import { GoogleGenAI, Tool } from "@google/genai";
import { GroundingMetadata } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const MODEL_NAME = 'gemini-2.5-flash';

// Helper to parse JSON from Markdown code blocks or raw text
function parseJSON<T>(text: string): T {
  try {
    // Try parsing directly
    return JSON.parse(text);
  } catch (e) {
    // Try extracting from code block
    const match = text.match(/```json\s*([\s\S]*?)\s*```/) || text.match(/```\s*([\s\S]*?)\s*```/);
    if (match) {
      try {
        return JSON.parse(match[1]);
      } catch (innerE) {
        console.error("Failed to parse inner JSON", innerE);
      }
    }
    console.error("Failed to parse JSON", e);
    throw new Error("No se pudo interpretar la respuesta de la IA. Por favor, intenta de nuevo.");
  }
}

export async function generatePillars(topic: string): Promise<{ data: { pillars: string[] }, grounding: GroundingMetadata | undefined }> {
  const prompt = `
    Actúa como un experto mentor en estrategia de contenidos y cursos online.
    El usuario quiere crear un curso sobre el tema: "${topic}".
    
    Tu tarea es generar 10 "Temas Pilar" (Pillar Topics) amplios y estratégicos relacionados con este tema.
    Utiliza Google Search para identificar tendencias actuales si es relevante.

    Responde ESTRICTAMENTE con un objeto JSON con la siguiente estructura:
    {
      "pillars": ["Tema 1", "Tema 2", ..., "Tema 10"]
    }
    No añadas texto antes ni después del JSON, solo el bloque de código JSON.
  `;

  const response = await ai.models.generateContent({
    model: MODEL_NAME,
    contents: prompt,
    config: {
      tools: [{ googleSearch: {} }],
      temperature: 0.7,
    }
  });

  const text = response.text || "{}";
  const data = parseJSON<{ pillars: string[] }>(text);
  const grounding = response.candidates?.[0]?.groundingMetadata;

  return { data, grounding };
}

export async function generateVariations(pillar: string, contextTopic: string): Promise<{ data: { variations: string[] }, grounding: GroundingMetadata | undefined }> {
  const prompt = `
    Actúa como un experto mentor de cursos.
    Contexto general: "${contextTopic}".
    Tema Pilar seleccionado: "${pillar}".
    
    Genera 10 "Variaciones de Lección" específicas, atractivas y educativas para este pilar.
    Deben ser títulos de lecciones o micro-cursos potenciales.
    Usa Google Search para asegurar que sean relevantes hoy en día.

    Responde ESTRICTAMENTE con un objeto JSON:
    {
      "variations": ["Variación 1", "Variación 2", ..., "Variación 10"]
    }
  `;

  const response = await ai.models.generateContent({
    model: MODEL_NAME,
    contents: prompt,
    config: {
      tools: [{ googleSearch: {} }],
      temperature: 0.7,
    }
  });

  const text = response.text || "{}";
  const data = parseJSON<{ variations: string[] }>(text);
  const grounding = response.candidates?.[0]?.groundingMetadata;

  return { data, grounding };
}

export async function generateCourse(variation: string, pillar: string, contextTopic: string): Promise<{ data: any, grounding: GroundingMetadata | undefined }> {
  const prompt = `
    Actúa como un diseñador instruccional de clase mundial. Crea un curso completo, interactivo y visual para:
    
    Título del Curso (Variación): "${variation}"
    Pilar: "${pillar}"
    Tema Base: "${contextTopic}"
    
    Requisitos del Curso:
    1. Estética visual: Elige un color temático (indigo, emerald, rose, amber, blue, o slate).
    2. Estructura: Divide el curso en 4 o 5 módulos/bloques claros.
    3. Contenido: Para cada módulo, genera contenido educativo de alta calidad (teoría breve, ejemplos prácticos). Usa Markdown para el contenido (negritas, listas).
    4. Visuales:
       - Asigna un "imageSeed" (una palabra clave corta en inglés) para buscar imágenes en cada módulo.
       - Incluye al menos UN gráfico/esquema en uno de los módulos con datos ficticios pero realistas (para visualizar con un gráfico de barras, líneas o pastel).
    5. Evaluación: Crea un quiz de 3-5 preguntas tipo test al final.
    
    Usa Google Search para validar datos o buscar ejemplos actuales si es necesario.
    
    Responde ESTRICTAMENTE con el siguiente formato JSON:
    {
      "title": "Título atractivo del curso",
      "description": "Descripción breve y motivadora",
      "themeColor": "indigo", 
      "modules": [
        {
          "title": "Nombre del Módulo",
          "content": "Contenido en Markdown...",
          "imageSeed": "technology", 
          "chart": { "title": "Crecimiento de...", "type": "bar", "data": [{"label": "A", "value": 10}, {"label": "B", "value": 20}] } // Opcional, solo si aplica
        }
      ],
      "quiz": [
        {
          "question": "¿Pregunta?",
          "options": ["A", "B", "C"],
          "correctAnswerIndex": 0
        }
      ]
    }
  `;

  const response = await ai.models.generateContent({
    model: MODEL_NAME,
    contents: prompt,
    config: {
      tools: [{ googleSearch: {} }],
      temperature: 0.5, // Lower temperature for more structured output
    }
  });

  const text = response.text || "{}";
  const data = parseJSON<any>(text);
  const grounding = response.candidates?.[0]?.groundingMetadata;

  return { data, grounding };
}
