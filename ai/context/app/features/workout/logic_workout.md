# Live Workout Logic - Especificación Lógica (V1)

## 1. Overview
*   **Propósito:** Controlar la Máquina de Estados de la sesión de entrenamiento, garantizando la integridad de los datos registrados (sets, tiempos) y la persistencia ante cierres inesperados (background save).
*   **UI Relacionada:** [screen_workout.md](./screen_workout.md)

## 2. Data Models (Supabase & Store)

### 2.1. Schema: `workouts` (Sesión)
*   `id`: uuid (PK)
*   `user_id`: uuid (FK)
*   `routine_version_id`: uuid (FK -> routine_versions.id)
*   `started_at`: timestamp
*   `ended_at`: timestamp (Nullable, si null está en progreso)
*   `status`: text ('in_progress', 'completed', 'discarded')
*   `volume_load`: float (Suma total de kg * reps)
*   `notes`: text (Feedback cualitativo final)

### 2.2. Schema: `workout_sets` (Log Granular)
*   `id`: uuid
*   `workout_id`: uuid (FK)
*   `exercise_name`: text (Snapshot del nombre en ese momento)
*   `set_number`: int
*   `weight_kg`: float
*   `reps`: int
*   `rpe`: int (1-10)
*   `completed_at`: timestamp

### 2.3. Client Store (`useWorkoutStore`)
*   `status`: 'idle' | 'active' | 'resting' | 'finished'
*   `currentExerciseIndex`: number
*   `logs`: Map<exerciseId, SetData[]>
*   `timer`: { secondsCheck: number, isRunning: boolean }

## 3. Algoritmos y Flujos

### 3.1. Session Initialization
1.  **Input:** `routine_version_id` desde Dashboard.
2.  **Action:** Crear row en `workouts` con `status='in_progress'`.
3.  **Local State:** Cargar la estructura de ejercicios en Zustand. Inicializar logs vacíos.

### 3.2. Set Logging & Progression
1.  Usuario confirma set.
2.  **Validación:** Peso > 0, Reps > 0.
3.  **Local Update:** Marcar set como 'done' en UI. Iniciar `RestTimer` (basado en recomendación del ejercicio).
4.  **Async Save:** Enviar `INSERT` a `workout_sets` en background (Optimistic UI).
5.  **Auto-Advance:** Si todos los sets del ejercicio están listos, preguntar si pasar al siguiente.

### 3.3. Session Termination (Finish)
1.  **Check:** ¿Todos los ejercicios tienen al menos 1 set? (Si no, advertir "Workout Incompleto").
2.  **Calculation:** Sumar volumen total.
3.  **Update:** `UPDATE workouts SET ended_at = NOW(), status = 'completed'`.
4.  **Analysis Trigger:** Invocar Edge Function `analyze-workout-performance` (futuro) para detectar PRs.

### 3.4. Extra Mile (Dynamic Extension)
*   Si el usuario pide "Más cardio" al final:
    *   Agent Tool `extend_session(minutes, type)` genera ejercicios nuevos.
    *   Store agrega estos ejercicios al array `exercises` en tiempo real.

## 4. Edge Functions
*   **`analyze-post-workout`:**
    *   Trigger: DB Update on `workouts.status = 'completed'`.
    *   Acción: Comparar cargas vs historial. Si hay récord, crear notificación o entrada en `daily_insights`.

## 5. Manejo de Errores
*   **Crash Recovery:** Si la app se cierra, al reabrir `useEffect` consulta `workouts` buscando `status='in_progress'`. Si encuentra, restaura el estado local.
*   **Offline Mode:** Si no hay red, guardar logs en `localStorage` y sincronizar cuando vuelva la conexión (Queue system).

## 6. Diagrama de Estado (Mermaid)
```mermaid
stateDiagram-v2
    [*] --> Idle
    Idle --> Active : Start Workout
    Active --> Resting : Log Set
    Resting --> Active : Timer End / Skip
    Active --> Finished : Complete All
    Finished --> [*]
```
