# Flujos de Interacción - Chat (Use Cases)

Este documento detalla paso a paso cómo interactúa el usuario con el agente en los casos de uso principales, incluyendo qué sucede en el backend ("Under the hood").

## Flujo 1: Consulta y Generación de Rutina

**Escenario:** El usuario entra al chat y pide una rutina para hoy.

1.  **User (Input):** "Hoy quiero entrenar pierna, pero tengo solo 45 minutos."
2.  **System (RAG):**
    *   Busca en `memories`: Encuentra "Lesión de rodilla (evitar alto impacto)".
    *   Busca en `users`: Encuentra "Nivel Intermedio, Gimnasio".
3.  **Rabbit (Thinking - Edge Function):**
    *   *Prompt:* "Genera rutina de PIERNA, < 45 min, para INTERMEDIO. EXCLUYE saltos por lesión de rodilla."
4.  **Rabbit (Response):**
    *   "¡Entendido! Vamos a darle fuego a esas piernas cuidando la rodilla. Aquí tienes tu plan exprés:
        1.  Prensa 4x12
        2.  Extensiones de cuádriceps 3x15
        ...
        ¿Te parece bien o cambiamos algo?"
5.  **User (Action):** "Me gusta, vamos."
6.  **Rabbit (Tool Use):**
    *   Ejecuta herramienta `create_workout_session` en DB.
    *   Responde: "¡Listo! He cargado la rutina. Toca aquí para empezar." (Muestra Botón [Iniciar Rutina]).

## Flujo 2: Registro de Nutrición (Vision)

**Escenario:** El usuario va a comer y quiere registrarlo con una foto.

1.  **User (Action):** Toca botón (+) -> "Cámara" -> Toma foto al plato (Pollo con arroz).
2.  **App (Upload):** Sube imagen a Supabase Storage `food-logs/uuid.jpg`.
3.  **Rabbit (Vision Analysis):**
    *   Envía URL a Gemini Vision.
    *   *Prompt:* "Identifica alimentos y estima macros (Proteína, Carbs, Grasa, Calorías). Sé preciso."
4.  **Rabbit (Response):**
    *   "Veo un buen plato de pollo con arroz y brócoli.
        Calculo aprox:
        - 🍗 30g Proteína
        - 🍚 45g Carbs
        - 🔥 ~450 kcal
        ¿Lo registro así?"
5.  **User (Input):** "Sí, pero añade medio aguacate que no se ve."
6.  **Rabbit (Correction & Save):**
    *   Recalcula añadiendo aguacate.
    *   Ejecuta herramienta `log_meal` en DB.
    *   "¡Hecho! Agregado."

## Flujo 3: Corrección de Técnica (Video Analysis)

**Escenario:** El usuario duda de su técnica en Peso Muerto.

1.  **User (Input):** "Mira mi peso muerto, siento que arqueo la espalda." (Sube video 10s).
2.  **App (Upload):** Sube video a bucket `technique-videos`.
3.  **Rabbit (Video Analysis):**
    *   Envía a Gemini 1.5 Flash (Optimizado video).
    *   *System Prompt:* "Eres un coach biomecánico. Analiza SEGURIDAD lumbar."
4.  **Rabbit (Feedback):**
    *   "He analizado el video. Tienes razón: en la subida estás perdiendo la neutralidad lumbar.
        ❌ Error: La cadera sube antes que el pecho.
        ✅ Corrección: Empuja el suelo con los talones y mantén el pecho alto."
    *   (Opcional: Envía GIF de ejemplo correcto).

## Flujo 4: Soporte Emocional y Motivación

**Escenario:** Usuario lleva 3 días sin entrenar y escribe desmotivado.

1.  **User (Input):** "Hoy no tengo ganas, estoy cansado del trabajo."
2.  **System (Context):**
    *   Detecta `last_workout` fue hace 3 días.
    *   Analiza sentimiento: Negativo/Baja energía.
3.  **Rabbit (Empathy Strategy):**
    *   No presiona ("¡No seas vago!").
    *   Negocia ("Entiendo, el trabajo agota.").
4.  **Rabbit (Response):**
    *   "Te entiendo perfectamente, hay días que pesan.
        Propuesta: No hagas la rutina completa hoy. Hagamos solo 15 minutos de movilidad para soltar el cuerpo.
        Si al terminar sigues cansado, lo dejamos ahí. ¿Trato?"
5.  **User (Input):** "Vale, 15 minutos sí puedo."
6.  **Rabbit (Action):** Ajusta la rutina a "Movilidad - 15 min" y la activa.
