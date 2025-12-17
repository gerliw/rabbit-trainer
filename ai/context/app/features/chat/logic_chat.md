# Agent Core Logic - Especificación Lógica (V1)

## 1. Overview
*   **Propósito:** Gestionar el ciclo de vida de la conversación, la persistencia de mensajes, la integración con el modelo de IA (Gemini) y la ejecución de Herramientas (Tools).
*   **UI Relacionada:** [screen_chat.md](./screen_chat.md)

## 2. Data Models (Supabase & Store)

### 2.1. Tablas de Base de Datos
*   **`chat_history`**
    *   `id`: uuid (PK)
    *   `user_id`: uuid (FK -> users.id)
    *   `role`: text ('user', 'assistant')
    *   `content`: text
    *   `metadata`: jsonb (Para guardar tool_calls, referencias a imágenes, o IDs de rutinas generadas)
    *   `created_at`: timestamp

*   **`memories` (Vector Store)**
    *   `id`: uuid
    *   `user_id`: uuid
    *   `content`: text (El hecho recordado, ej: "Le duele la rodilla izquierda")
    *   `embedding`: vector(1536)
    *   `created_at`: timestamp

### 2.2. Client Store (Zustand - `useChatStore`)
*   Mantiene el estado efímero de la sesión actual para renderizado instantáneo (Optimistic Updates).
*   Sincroniza en background con Supabase.

## 3. Algoritmos y Flujos

### 3.1. The Agent Loop (Flujo Principal)
Este proceso ocurre en la Edge Function `chat-with-rabbit`.

1.  **Recepción:** Usuario envía mensaje `M`.
2.  **Context Retrieval (RAG):**
    *   Generar embedding de `M`.
    *   Buscar en tabla `memories` los top 3 vectores similares.
    *   Recuperar "User Profile" (nombre, lesiones, equipo) de tabla `users`.
    *   Construir `SystemPrompt` inyectando este contexto.
3.  **Inferencia (Gemini):**
    *   Enviar `SystemPrompt` + `ChatHistory` (últimos 10 msgs) + `M` a Gemini API.
    *   Activar `tools` definition (ver sección 4).
4.  **Tool Execution (Decision Node):**
    *   **Caso A (Texto):** Gemini responde texto directo. -> Fin.
    *   **Caso B (Tool Call):** Gemini pide ejecutar `create_routine(...)`.
        *   Edge Function ejecuta la lógica de la herramienta (DB Insert).
        *   Se retroalimenta el resultado a Gemini.
        *   Gemini genera respuesta final confirmando la acción ("He creado tu rutina").
5.  **Persistencia:** Guardar mensaje de usuario y respuesta de asistente en `chat_history`.

### 3.2. Multimodal Processing
*   **Imágenes:** Se suben primero a Supabase Storage (`chat-media/{uid}/...`). La URL pública (o firmada) se pasa a Gemini Pro Vision dentro del array de contenido del mensaje.

## 4. Definición de Herramientas (Agent Tools)
El agente tiene acceso a las siguientes funciones (Function Calling):

*   `create_routine(name, goal, days, schedule_json)`: Crea registro en DB `routines`.
*   `update_user_metric(metric_name, value)`: Actualiza perfil (peso, altura).
*   `log_meal(description, calories, macros)`: Registra ingesta.
*   `search_memory(query)`: Búsqueda explícita en base de conocimiento.

## 5. Manejo de Errores y Edge Cases
*   **Fallo de Red:** Si Edge Function falla, cliente muestra "Error de conexión, reintentar" y marca el mensaje con ícono rojo.
*   **Alucinación de Tools:** Si Gemini intenta llamar una tool inexistente, el sistema devuelve un mensaje de error de sistema al modelo para que se corrija.
*   **Latencia:** Mostrar "Thinking..." inmediatamente. Si tarda >10s, mostrar mensaje de "Esto está tomando más de lo esperado...".

## 6. Diagrama de Secuencia (Mermaid)
```mermaid
sequenceDiagram
    participant User
    participant Client (UI)
    participant EdgeFunc
    participant Database
    participant Gemini

    User->>Client: "Dame una rutina de fuerza"
    Client->>Client: Optimistic Add Message
    Client->>EdgeFunc: POST /chat (msg)
    EdgeFunc->>Database: Fetch Context (Profile + Memories)
    Database-->>EdgeFunc: Context Data
    EdgeFunc->>Gemini: Prompt + Context + Msg
    Gemini-->>EdgeFunc: ToolCall: create_routine(...)
    EdgeFunc->>Database: INSERT into routines
    Database-->>EdgeFunc: routine_id
    EdgeFunc->>Gemini: ToolResult: {id: "123", status: "success"}
    Gemini-->>EdgeFunc: "Listo, creé tu rutina ID 123"
    EdgeFunc-->>Client: Response JSON
    Client->>Client: Render Response
```
