# Routine Management - Especificación Lógica (V1)

## 1. Overview
*   **Propósito:** Definir el esquema de datos de las Rutinas, el mecanismo de Versionado (crucial para la adaptación del agente) y las funciones de lectura/escritura en la DB.
*   **UI Relacionada:** [screen_routine_details.md](./screen_routine_details.md) y Cards en Chat.

## 2. Data Models (Supabase)

### 2.1. Schema: `routines` (Cabecera)
*   `id`: uuid (PK)
*   `user_id`: uuid (FK)
*   `current_active_version_id`: uuid (FK -> routine_versions.id, Nullable)
*   `status`: text ('active', 'archived', 'completed')
*   `created_at`: timestamp

### 2.2. Schema: `routine_versions` (Detalle Inmutable)
*   `id`: uuid (PK)
*   `routine_id`: uuid (FK -> routines.id)
*   `version_number`: int (1, 2, 3...)
*   `version_label`: text (ej. "Ajuste Rodilla", "Progresión Semana 4")
*   `structure_json`: jsonb (El plan completo, ver estructura abajo)
*   `change_reason`: text (Contexto para el LLM: por qué se creó esta versión)
*   `created_at`: timestamp

### 2.3. JSON Structure (`structure_json`)
Este es el contrato estricto que el Agente debe generar.
```json
{
  "meta": {
    "generated_by": "rabbit-v1",
    "focus": "Hypertrophy",
    "difficulty": "Intermediate"
  },
  "schedule": [
    {
      "day_id": "day_a",
      "name": "Torso Empuje",
      "exercises": [
        {
          "id": "ex_1",
          "name": "Dumbbell Press",
          "target_sets": 3,
          "target_reps": "8-12",
          "target_rpe": 8,
          "notes": "Control eccentric"
        }
      ]
    }
  ]
}
```

## 3. Algoritmos y Flujos

### 3.1. Fetch Active Routine
1.  Query `routines` where `user_id = auth.uid()` AND `status = 'active'`.
2.  Si existe, tomar `current_active_version_id`.
3.  Query `routine_versions` by ID.
4.  Retornar JSON parseado al frontend.

### 3.2. Create Routine Version (Agent Tool)
Esta es la lógica que ejecuta el Agente cuando el usuario pide un cambio.
*   **Input:** `base_routine_id`, `modifications_description`.
*   **Proceso (Edge Function):**
    1.  Recuperar el JSON de la versión actual.
    2.  Pasar JSON + Modificaciones al LLM con prompt: "Act as JSON Editor. Apply these changes...".
    3.  Recibir nuevo JSON.
    4.  Insertar row en `routine_versions` (incrementar version_number).
    5.  Actualizar `routines.current_active_version_id` con el nuevo ID.
*   **Output:** Confirmación y renderizado de la nueva carta en el chat.

## 4. Edge Functions & RLS
*   **RLS:** `routines` y `routine_versions` solo legibles por `user_id`.
*   **Edge Function `manage-routine`:**
    *   Maneja la lógica transaccional de crear versión + actualizar puntero en una sola operación atómica.

## 5. Manejo de Errores
*   **JSON Inválido:** Si el LLM genera un JSON roto, la Edge Function debe validarlo contra un esquema Zod antes de guardar en DB. Si falla, reintentar generación (Self-Correction).
*   **Rutina Vacía:** El UI debe manejar el caso donde `schedule` array está vacío.

## 6. Diagrama de Entidad-Relación (Mermaid)
```mermaid
erDiagram
    USERS ||--o{ ROUTINES : has
    ROUTINES ||--|{ ROUTINE_VERSIONS : history
    ROUTINES {
        uuid id
        uuid current_active_version_id
    }
    ROUTINE_VERSIONS {
        uuid id
        jsonb structure
        string change_reason
    }
```
