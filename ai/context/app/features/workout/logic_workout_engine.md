# Workout - Logic Specification (V1)

## 1. Overview
*   **Propósito:** Orquestar la sesión de entrenamiento, garantizando la integridad de los datos y permitiendo flexibilidad en tiempo real.
*   **UI Relacionada:** [Enlace a `screen_active_session.md`](screen_active_session.md)

## 2. Data Models (Supabase)

### Tabla `workouts` (Cabecera)
*   `id`, `user_id`, `start_time`, `end_time`, `status` (in_progress, completed).

### Tabla `workout_sets` (Detalle)
*   `id`, `workout_id`, `exercise_name`.
*   `weight_kg` (Decimal).
*   `reps` (Int).
*   `rpe` (Int 1-10).
*   `feedback_text` (Text, "Me dolió el hombro").

## 3. Core Business Logic Flow

### A. Inicio de Sesión
1.  Crear registro en `workouts` con `status = 'in_progress'`.

### B. Registro de Set (Textual o Voz)
1.  **Input:** Datos crudos (Voz -> Texto -> JSON con Gemini).
2.  **Validación:** RPE entre 1-10.
3.  **Persistencia:** `INSERT INTO workout_sets`.
4.  **Feedback IA (Opcional):** Si el RPE es 10 o feedback es "dolor", invocar Edge Function para sugerir bajar peso en el siguiente set.

### C. Extra Mile (Fin de Rutina)
1.  **Trigger:** Usuario completa último ejercicio.
2.  **Check:** Si `duration < 45 min` y `avg_rpe < 7`.
3.  **Acción:** Rabbit sugiere: "¿Quieres agregar 10 min de brazos?".
4.  **Decisión:** Si "Sí", añadir bloques dinámicamente a la sesión actual.

## 4. API Interactions
*   **Supabase:** CRUD directo a tablas `workout_sets`.
*   **Edge Function:** `process-voice-log` (Convierte audio/texto natural a datos estructurados JSON).

## 7. Development Checklist
*   [ ] Tablas SQL `workouts` y `workout_sets`.
*   [ ] Función para parsear texto natural ("Hice 10 reps con 20") a JSON `{reps: 10, weight: 20}`.
