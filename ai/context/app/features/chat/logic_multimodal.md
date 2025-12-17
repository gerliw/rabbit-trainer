# Chat - Multimodal Logic Specification (V1)

## 1. Overview
Especificaciones para el manejo de Audio (Voz) y Video (Visión) dentro del chat.

## 2. Audio System (Voz)

### Input (User -> Rabbit)
1.  **Grabación:** Cliente graba en formato comprimido (M4A/Opus/WebM).
2.  **Upload:** Se sube a Supabase Storage bucket `audio-inputs`.
3.  **Procesamiento:** Gemini 1.5 Pro acepta audio nativo.
    *   *Opción A (Nativa):* Pasar la URI del archivo a Gemini.
    *   *Opción B (Whisper):* Usar OpenAI Whisper para transcribir antes (fallback). *Preferimos Opción A*.

### Output (Rabbit -> User)
1.  **Generación:** Texto respuesta de Rabbit.
2.  **TTS (Text-to-Speech):** Usar una API de voz (ej. ElevenLabs o Google Cloud TTS) para generar el audio.
3.  **Playback:** Cliente reproduce el audio automáticamente.

## 3. Vision System (Video/Foto)

### Análisis de Técnica
1.  **Upload:** Video subido a bucket `workout-videos`.
2.  **Análisis:**
    *   Edge Function invoca a Gemini 1.5 Pro/Flash con el video.
    *   **Prompt Crítico:** "Actúa como entrenador biomecánico. Analiza la postura en este video de [Ejercicio]. Identifica errores de seguridad (espalda arqueada, valgo de rodilla). Sé breve y constructivo."
3.  **Respuesta:** Texto con feedback técnico.

### Análisis de Nutrición
1.  **Upload:** Foto de plato.
2.  **Análisis:** Gemini Vision estima calorías y macros.
3.  **Prompt:** "Estima los macros de este plato. Formato JSON: {proteina, carbs, grasa, calorias}."

## 7. Development Checklist
*   [ ] Configurar Buckets privados en Supabase.
*   [ ] Probar latencia de Gemini 1.5 con Audio Nativo.
*   [ ] Seleccionar proveedor de TTS.
