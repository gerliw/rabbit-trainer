# Routine Details - Especificación de UI (Maqueta V0)

## 1. Propósito (Perspectiva de Usuario y UI)
*   **Objetivo del Usuario:** Comprender la estructura de su plan de entrenamiento, revisar los ejercicios de cada día y decidir si comenzar la sesión o pedir cambios.
*   **Contribución de la UI:** Transforma un objeto JSON complejo (la rutina generada por IA) en una agenda visual, digerible y motivadora. Actúa como el puente entre la "Planificación" y la "Ejecución".
*   **Características Clave de UI:**
    *   **Selector de Días (Tabs/Pills):** Navegación horizontal fluida entre los días de entrenamiento (ej. "Día 1: Pecho", "Día 2: Pierna").
    *   **Lista de Ejercicios Rica:** Cards de ejercicios que muestran sets, repeticiones, RPE objetivo y miniatura de video (si disponible).
    *   **Header Contextual de Versión:** Indicador claro de qué versión es esta (ej. "Hipertrofia v1.2 - Ajuste Rodilla") para reforzar la personalización.

## 2. Elementos Visuales y Layout
*   **Componentes Visuales Clave:**
    *   **Routine Header:**
        *   Descripción: Tarjeta superior con Título de Rutina, Duración estimada, Foco principal y Badge de Versión.
        *   Estilo: Fondo con gradiente sutil naranja/slate. Tipografía `headlineLarge`.
    *   **Day Selector:**
        *   Descripción: Lista horizontal scrollable de "Pills".
        *   Estado Activo: `bg-orange-600 text-white`. Inactivo: `bg-slate-800 text-slate-400`.
    *   **Exercise List (Vertical Stack):**
        *   Descripción: Lista de tarjetas, una por ejercicio.
        *   Contenido Card:
            *   Columna Izq: Nombre Ejercicio (Bold), Músculo principal (Small).
            *   Columna Der: Metadata (3 Sets x 10 Reps, RPE 8).
            *   Acción: Icono "Info/Video" y botón "Swap/Reemplazar" (para pedir cambio al agente).
    *   **Bottom Action Bar (Sticky):**
        *   Botón Primario: "Empezar Entrenamiento" (Lleva a `screen_workout.md`).
        *   Botón Secundario: "Editar con Rabbit" (Lleva a Chat con contexto pre-cargado).

*   **Boceto de Layout/Wireframe:**
    ```
    +--------------------------------------+
    | [< Back]  Detalle de Plan            | AppBar
    +--------------------------------------+
    | [Badge: v1.2]                        | Header
    | Hipertrofia Fase 1                   |
    | "Foco en ganancia muscular"          |
    +--------------------------------------+
    | (Day 1) (Day 2) (Day 3) (Day 4)      | Day Selector
    +--------------------------------------+
    | DÍA 1: PECHO Y TRÍCEPS               | Subheader
    |                                      |
    | +----------------------------------+ |
    | | Press Banca Plano                | | Exercise Card
    | | 4 Sets | 8-10 Reps | RPE 8       | |
    | | [Vid] [Swap]                     | |
    | +----------------------------------+ |
    |                                      |
    | +----------------------------------+ |
    | | Aperturas con Mancuernas         | |
    | | 3 Sets | 12-15 Reps | RPE 9      | |
    | +----------------------------------+ |
    |                                      |
    +--------------------------------------+
    | [    EMPEZAR ENTRENAMIENTO    ]      | Sticky Footer
    +--------------------------------------+
    ```

## 3. Animaciones y Transiciones
*   **Cambio de Día:** Swipe horizontal o Cross-fade rápido entre listas de ejercicios.
*   **Carga de Rutina:** Skeleton loader en las cards de ejercicios mientras se hace fetch del JSON.

## 4. Interacciones de Usuario y Navegación
*   **Seleccionar Día:**
    *   Acción: Tap en Pill de día.
    *   Respuesta: Actualiza la lista de ejercicios mostrada debajo.
*   **Click en "Empezar":**
    *   Acción: Tap en botón flotante inferior.
    *   Navegación: Va a `/workout/[routine_id]/[day_id]`.
*   **Click en "Swap/Editar":**
    *   Acción: Tap en opción de ejercicio.
    *   Navegación: Vuelve a `/chat` con un mensaje pre-lleno: "Quiero cambiar el ejercicio Press Banca porque...".

## 5. Estados de Pantalla
*   **Default:** Muestra el Día 1 (o el próximo día sugerido según la fecha).
*   **Loading:** Skeletons.
*   **Error:** "No se pudo cargar la rutina. [Reintentar]".

## 6.5 Interacción con Lógica (Contratos para Simulación V0)
*   **Funciones Lógicas Esperadas:**
    *   `getRoutineDetails(id: string)`: Promise<Routine>.
        *   *Simulación:* Retorna JSON estático de `logic_agent_routines.md`.
*   **Modelos de Datos:**
    *   `Routine`: `{ id, name, goal, version, days: [ { id, name, exercises: [] } ] }`.
    *   `Exercise`: `{ name, sets, reps, rpe, videoUrl }`.

## 7. Referencias de Estilo
*   **Colores:** Cards `bg-slate-900`, Textos `text-slate-50`.
*   **Iconos:** Lucide `Play`, `RefreshCw` (Swap), `Info`.

## 8. Checklist de Implementación
| Status      | Tarea                                                                  |
|-------------|------------------------------------------------------------------------|
| ⬜ Pendiente | Implementar Layout con Sticky Footer.                                  |
| ⬜ Pendiente | Componente `DaySelector` (Scroll horizontal).                          |
| ⬜ Pendiente | Componente `ExerciseCard` con props de sets/reps.                      |
| ⬜ Pendiente | Lógica de visualización del JSON de rutina.                            |

## 9. Especificaciones y Relaciones Clave
*   **Especificación Lógica V1:** [logic_routines.md](./logic_routines.md)
