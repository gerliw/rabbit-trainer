# Agent Tool: Routine Architect - Logic Specification (V1)

## 1. Overview
*   **Propósito:** Definir la estructura de datos de las rutinas y las "Tools" que el Agente usa para manipularlas.
*   **UI Relacionada:** [screen_routine_details.md](./screen_routine_details.md) (y Cards en Chat)

## 2. Data Models (Routines)

### 2.1. Routine Structure (JSON)
```json
{
  "id": "routine_123",
  "version": "1.0",
  "name": "Hipertrofia Fase 1",
  "goal": "Muscle Gain",
  "days_per_week": 4,
  "schedule": [
    {
      "day_name": "Día A - Pecho/Tríceps",
      "exercises": [
        { "name": "Press Banca", "sets": 3, "reps": "8-12", "rpe": 8 },
        { "name": "Cruce de Poleas", "sets": 3, "reps": "12-15", "rpe": 9 }
      ]
    }
  ]
}
```

## 3. Agent Tools (Functions exposed to LLM)

### `create_routine(user_profile, equipment)`
*   **Input:** Perfil completo + Lista de equipo.
*   **Process:** Generar estructura JSON válida.
*   **Output:** `routine_id`.

### `create_routine_version(base_routine_id, changes)`
*   **Input:** ID de rutina actual + Instrucción de cambio ("Quita las sentadillas").
*   **Process:** Clonar rutina -> Aplicar patch -> Guardar V1.1.
*   **Output:** `new_version_id`.

### `get_active_routine()`
*   **Output:** La rutina marcada como `current` en la DB.
