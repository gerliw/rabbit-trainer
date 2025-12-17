# Chat - Orchestrator Logic Specification (V1)

## 1. Overview
*   **Propósito:** Coordinar el flujo de mensajes entre el usuario y el modelo AI (Gemini), gestionando el historial y las herramientas.
*   **UI Relacionada:** [Enlace a `screen_chat.md`](screen_chat.md)

## 2. Architecture: The Loop
El flujo no es directo Cliente -> Gemini. Usamos una Edge Function como intermediario ("The Brain").

1.  **Input:** Cliente envía mensaje (Texto o URL de archivo).
2.  **Context Retrieval:** El Orquestador llama al `Memory System` para enriquecer el prompt (Ver `logic_memory_system.md`).
3.  **AI Processing:** Se envía Prompt + Contexto + Historial Reciente a Gemini.
4.  **Tool Execution:** Si Gemini pide ejecutar una acción (ej. `log_workout`), el Orquestador ejecuta el SQL correspondiente.
5.  **Response:** Se guarda la respuesta en DB y se devuelve al cliente.

## 3. Data Models
### Tabla `chat_history`
*   `id`, `user_id`.
*   `role` ('user', 'assistant', 'system').
*   `content` (Text).
*   `media_url` (Text, nullable).
*   `created_at`.

## 4. Edge Function: `chat-orchestrator`
```typescript
async function handler(req) {
  const { message, userId } = req.body;

  // 1. Get Long Term Memory
  const memories = await getRelevantMemories(message, userId);

  // 2. Build System Prompt
  const systemPrompt = buildPrompt(userProfile, memories);

  // 3. Call Gemini
  const response = await gemini.generateContent(systemPrompt, message);

  // 4. Save & Return
  await saveToHistory(userId, 'assistant', response.text);
  return response.text;
}
```

## 9. Key Specifications & Relations
*   **Memory System:** [Ver `logic_memory_system.md`](logic_memory_system.md)
