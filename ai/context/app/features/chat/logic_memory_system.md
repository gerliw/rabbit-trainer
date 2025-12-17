# Chat - Memory System Logic Specification (V1)

## 1. Overview
El sistema de memoria permite a Rabbit recordar información a través del tiempo, superando la ventana de contexto limitada de los LLMs. Combina memoria a corto plazo (SQL directo) y memoria a largo plazo (Búsqueda Vectorial/RAG).

## 2. Estrategia de Memoria

### Nivel 1: Memoria de Trabajo (Short-Term)
*   **Fuente:** Tabla `chat_history`.
*   **Mecanismo:** Se inyectan los últimos 10-20 mensajes directamente en el prompt de cada interacción.
*   **Objetivo:** Mantener el hilo de la conversación actual.

### Nivel 2: Memoria Episódica (Long-Term / RAG)
*   **Fuente:** Tabla `memories` (pgvector).
*   **Mecanismo:** Búsqueda por similitud semántica (Embeddings).
*   **Objetivo:** Recordar hechos pasados ("Me duele la rodilla izquierda desde 2022", "No me gusta el brócoli").

## 3. Data Models (Postgres + pgvector)

### Tabla `memories`
*   `id` (UUID).
*   `user_id` (FK).
*   `content` (Text): El fragmento de información (ej. "El usuario tiene una lesión de menisco").
*   `embedding` (vector(768)): Representación matemática generada por `text-embedding-004`.
*   `created_at`.
*   `importance` (Int 1-5): Relevancia del recuerdo (opcional).

## 4. Algoritmos

### A. Almacenamiento (Memory Consolidation)
Este proceso ocurre en segundo plano (Background Job o Trigger asíncrono) tras cada sesión de chat significativa.

1.  **Análisis:** Una IA auxiliar analiza los últimos mensajes nuevos.
2.  **Extracción:** Identifica "Hechos Clave" (Fact Extraction).
    *   *Prompt:* "Extrae hechos permanentes sobre el usuario de esta charla: [Chat Log]".
3.  **Vectorización:** Genera embeddings para esos hechos usando Gemini Embeddings API.
4.  **Guardado:** Inserta en la tabla `memories`.

### B. Recuperación (Retrieval - RAG)
Ocurre en **cada mensaje** del usuario antes de llamar al LLM principal.

1.  **Embedding Query:** Se convierte el mensaje actual del usuario a vector.
2.  **Búsqueda:**
    ```sql
    SELECT content
    FROM memories
    WHERE user_id = ?
    ORDER BY embedding <-> query_vector
    LIMIT 3;
    ```
3.  **Inyección:** Los resultados se añaden al System Prompt bajo la sección `[CONTEXTO RECUPERADO]`.

## 7. Development Checklist
*   [ ] Habilitar extensión `vector` en Supabase.
*   [ ] Crear tabla `memories` con columna vector.
*   [ ] Implementar función `store_memory` (Extraction + Embedding).
*   [ ] Implementar función `retrieve_memory` (Search).
