# Live Workout - Especificación de UI (Maqueta V0)

## 1. Propósito (Perspectiva de Usuario y UI)
*   **Objetivo del Usuario:** Ejecutar su rutina asignada con la menor fricción posible, llevando un registro preciso de cargas, repeticiones y esfuerzo (RPE), mientras recibe instrucciones de descanso y técnica.
*   **Contribución de la UI:** Debe ser una interfaz de "Alto Contraste" y "Botones Grandes", diseñada para usarse con manos sudorosas o en movimiento. Elimina todo lo que no sea esencial para el set actual.
*   **Características Clave de UI:**
    *   **Focus Mode:** Solo se ve el ejercicio actual.
    *   **Temporizador de Descanso Flotante:** Siempre visible tras completar un set.
    *   **Sliders de RPE:** Input gestual fácil para registrar esfuerzo sin escribir números.
    *   **Audio Feedback:** Indicaciones auditivas (opcionales) de inicio/fin de descanso.

## 2. Elementos Visuales y Layout
*   **Componentes Visuales Clave:**
    *   **Session Header:**
        *   Contenido: Cronómetro total de sesión (00:00), Nombre del Ejercicio (Grande), Barra de Progreso (Ejercicio 2 de 6).
        *   Estilo: Sticky Top. Texto muy legible (`text-2xl` o `text-3xl`).
    *   **Current Exercise Card:**
        *   Visual: Video/GIF de técnica en loop (opcional).
        *   Instructions: Notas clave del entrenador ("Mantén los codos pegados").
    *   **Set Logger (The Input):**
        *   Filas por Set: `[Set 1] [Peso KG] [Reps] [RPE] [CheckBtn]`.
        *   Estado: Set completado se vuelve verde y colapsa. Set actual está expandido.
        *   Previous Data: Muestra pequeño "Last: 20kg x 10" como referencia fantasma.
    *   **Rest Timer Overlay:**
        *   Aparece al marcar un set como "Done".
        *   Cuenta regresiva grande. Botones: "+30s", "Skip".
    *   **Controls Footer:**
        *   Botones: "Anterior", "Siguiente Ejercicio" (Si se quiere saltar).
        *   Botón "Finish Workout" (al final).

*   **Boceto de Layout/Wireframe:**
    ```
    +--------------------------------------+
    | 14:32 |  2/6 Press Banca      | Exit | Header
    +--------------------------------------+
    | [ VIDEO / GIF Placeholder ]          |
    | "Baja lento, explota al subir"       |
    +--------------------------------------+
    | SET 1:  [ 20kg ] x [ 12 ]   ( DONE ) | Completed Set
    +--------------------------------------+
    | SET 2:  (Current)                    | Active Set
    | Peso: [ 20kg (-) (+) ]               |
    | Reps: [ 12   (-) (+) ]               |
    | RPE:  [ 8    (Slider) ]              |
    |                                      |
    | [     MARCAR COMPLETADO (Check)    ] | Big Button
    +--------------------------------------+
    | SET 3:  Waiting...                   | Future Set
    +--------------------------------------+
    | [< Prev]              [Next Ejercicio]| Footer
    +--------------------------------------+
    ```

## 3. Animaciones y Transiciones
*   **Set Completion:** Al dar click en "Check", la fila brilla verde (`bg-green-500/20`), se contrae, y el Rest Timer hace "Slide Up" desde abajo.
*   **Exercise Transition:** Slide horizontal (estilo carrusel) al pasar al siguiente ejercicio.

## 4. Interacciones de Usuario y Navegación
*   **Log Set:**
    *   Acción: Ajustar valores (steppers o teclado) -> Tap "Completar".
    *   Feedback: Vibración háptica (si mobile), sonido "Ding", inicia timer.
*   **Adjust Timer:**
    *   Acción: Tap "+30s" en el overlay de descanso.
    *   Feedback: El contador salta inmediatamente.
*   **Finish Session:**
    *   Acción: Al completar el último set del último ejercicio.
    *   Navegación: Pantalla de "Session Summary" (Confeti, XP ganada, Resumen de volumen).

## 5. Estados de Pantalla
*   **Active:** Usuario en medio de un set.
*   **Resting:** Pantalla dominada por el Timer.
*   **Paused:** Sesión detenida manualmente.

## 6.5 Interacción con Lógica (Contratos para Simulación V0)
*   **Funciones Lógicas Esperadas:**
    *   `logSet(setId: string, data: {weight, reps, rpe})`: void.
    *   `finishWorkout(summary: object)`: Promise<void>.
*   **Modelos de Datos:**
    *   `ActiveSession`: `{ id, startTime, currentExerciseIndex, setsLog: [] }`.

## 7. Referencias de Estilo
*   **Colores:** Énfasis en Verde (Completado) y Naranja (Acción Principal). Background oscuro para ahorro de batería en pantallas OLED.
*   **Tipografía:** Números monoespaciados (`font-mono`) para los inputs de datos.

## 8. Checklist de Implementación
| Status      | Tarea                                                                  |
|-------------|------------------------------------------------------------------------|
| ⬜ Pendiente | Layout "Focus Mode" (sin tabs ni navbars).                             |
| ⬜ Pendiente | Componente `SetRow` con inputs numéricos inteligentes.                 |
| ⬜ Pendiente | Componente `RestTimer` con lógica de cuenta atrás.                     |
| ⬜ Pendiente | Integración con `LiveSessionStore` (Zustand).                          |

## 9. Especificaciones y Relaciones Clave
*   **Especificación Lógica V1:** [logic_workout.md](./logic_workout.md)
