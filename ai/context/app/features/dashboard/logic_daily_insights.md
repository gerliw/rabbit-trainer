# Dashboard - Logic Specification (V1)

## 1. Overview
*   **Propósito:** Generar contenido dinámico y motivacional cada día.
*   **UI Relacionada:** [Enlace a `screen_home.md`](screen_home.md)

## 2. Data Models & State

### Tabla `daily_insights`
*   `id` (UUID).
*   `user_id` (FK).
*   `date` (Date).
*   `content` (Text, generado por AI).
*   `type` (Enum: recovery, push, nutrition).
*   `created_at` (Timestamp).

## 3. Core Business Logic Flow

### A. Generación del Insight (Edge Function)
Esta lógica corre idealmente en un cron job nocturno o "Lazy Load" al primer login del día.

1.  **Recopilación de Contexto:**
    *   Leer últimos entrenamientos (`workouts`).
    *   Leer última entrada de sueño/estrés (si existe en `chat_history`).
    *   Leer objetivo actual (`user_profile`).
2.  **Llamada a Gemini:**
    *   Prompt: "Genera una recomendación de una frase para [Usuario] basada en que ayer entrenó Pierna pesado y durmió 5 horas."
3.  **Persistencia:** Guardar en tabla `daily_insights`.

### B. Lectura en Frontend
1.  **Query:** `SELECT * FROM daily_insights WHERE user_id = me AND date = today`.
2.  **Fallback:** Si no existe, invocar Edge Function `generate-insight` al vuelo.

## 4. API Interactions
*   **Supabase Edge Function:** `generate-daily-insight`.

## 7. Development Checklist
*   [ ] Crear tabla `daily_insights`.
*   [ ] Crear Edge Function con lógica de RAG simple (leer historial reciente).
*   [ ] Integrar llamada en el `useEffect` del Dashboard.
