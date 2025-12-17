# Workout - UI Specification (V0 Maquette)

## 1. Propósito
*   **User Goal:** Seguir una rutina sin distracciones, registrar pesos fácilmente y recibir feedback.
*   **Key UI Features:** Interfaz minimalista "Hands-Free", cronómetro gigante, botón de micrófono prominente.

## 2. Visual Elements & Layout
*(Referencia a `../../styleguide.md`)*

### Pantalla Active Session
1.  **Top Bar:**
    *   Nombre Ejercicio Actual (ej. "Sentadilla Hack").
    *   Set Actual / Total (ej. "Set 2 de 4").
2.  **Main Content (Center):**
    *   Video/GIF demostrativo (pequeño).
    *   **Contadores Grandes:** Peso Sugerido (kg) | Reps Objetivo.
    *   **Input Real:** Campos grandes para editar Peso y Reps realizados.
3.  **Voice Feedback Zone:**
    *   Visualizador de onda de audio cuando Rabbit habla o escucha.
4.  **Bottom Controls:**
    *   Botón Micrófono (Activar comando de voz).
    *   Botón "Siguiente Set" / "Terminar".

## 3. User Interactions
*   **Comando de Voz:**
    *   Usuario dice: "Hice 100 kilos por 8 repeticiones, me costó un 9".
    *   UI: Actualiza automáticamente los inputs de Peso, Reps y RPE.
*   **Navegación:** Al terminar sets, avanza al siguiente ejercicio.

## 6.5 Interacción con Lógica (Contratos V0)
*   **Métodos Esperados:**
    *   `logSet(exerciseId, weight, reps, rpe, notes)`
    *   `nextExercise()`
    *   `finishWorkout()`
*   **Estados:** `isListening`, `isProcessingVoice`.

## 9. Key Specifications & Relations
*   **Lógica Relacionada:** [Enlace a `logic_workout_engine.md`](logic_workout_engine.md)
