# Dashboard - Especificación de UI (Maqueta V0)

## 1. Propósito (Perspectiva de Usuario y UI)
*   **Objetivo del Usuario:** Tener una visión clara de "Qué toca hacer hoy" y sentirse motivado por su progreso reciente. Es el punto de partida (Landing) tras el login.
*   **Contribución de la UI:** Organiza la complejidad del ecosistema en tres pilares: Acción Inmediata (Rutina), Motivación (Progreso) y Contexto (Saludo/Insights).
*   **Características Clave de UI:**
    *   **Saludo Contextual:** "Buenos días, Juan. Hoy toca Pierna".
    *   **Active Routine Card (Hero):** El elemento más grande. Muestra la próxima sesión programada. Si hay una sesión a medias, muestra "Resume Workout".
    *   **Weekly Strike Widget:** Visualización de días entrenados en la semana actual (círculos llenos/vacíos).
    *   **Quick Stats:** Chips horizontales con métricas clave (Volumen total, Peso actual).

## 2. Elementos Visuales y Layout
*   **Componentes Visuales Clave:**
    *   **Greeting Section:**
        *   Texto: `text-3xl font-bold text-slate-50`.
        *   Subtexto: Insight diario generado por IA ("Has dormido bien, hoy podemos empujar fuerte").
    *   **Hero Card (Next Workout):**
        *   Estilo: Fondo degradado `from-orange-600 to-orange-700`. Sombra pronunciada.
        *   Contenido: Título Rutina, Duración, Icono Play Grande.
        *   Acción: Navega directamente a `screen_workout.md` o `screen_routine_details.md`.
    *   **Progress Grid (Bento Box):**
        *   **Card 1 (Consistency):** Gráfico de calor o Bubbles de los últimos 7 días.
        *   **Card 2 (Volume):** Gráfico de línea simple (Sparkline) mostrando tendencia de carga.
        *   **Card 3 (Body):** Peso corporal actual vs Objetivo.
    *   **Quick Actions:**
        *   Botones circulares pequeños para: "Log Comida", "Log Peso", "Hablar con Rabbit".

*   **Boceto de Layout/Wireframe:**
    ```
    +--------------------------------------+
    | [Avatar]        [Notif] [Settings]   | AppBar
    +--------------------------------------+
    | Hola, Juan!                          | Greeting
    | "Racha de 3 días, ¡sigue así!"       |
    |                                      |
    | +----------------------------------+ |
    | | NEXT UP: HIPERTROFIA DÍA 2       | | Hero Card
    | | [Icono Pesa] Pierna y Hombro     | |
    | | [     EMPEZAR AHORA (Play)     ] | |
    | +----------------------------------+ |
    |                                      |
    | Progreso Semanal:                    |
    | (L) (M) (X) (J) (V) (S) (D)          | Streak
    | [X] [X] [X] [ ] [ ] [ ] [ ]          |
    |                                      |
    | +------------+  +------------+       | Stats Grid
    | | 1.500 kg   |  | 75.5 kg    |       |
    | | Volumen    |  | Peso       |       |
    | +------------+  +------------+       |
    |                                      |
    +--------------------------------------+
    | [Home] [Rutinas] [Chat] [Perfil]     | Bottom Nav
    +--------------------------------------+
    ```

## 3. Animaciones y Transiciones
*   **Hero Entry:** Fade in + Slide Up al cargar el dashboard.
*   **Streak Celebration:** Si el usuario entra tras completar un entreno, el círculo del día actual se anima (pop + confetti).

## 4. Interacciones de Usuario y Navegación
*   **Tap Hero Card:**
    *   Navegación: Va a la pantalla de detalle de rutina (`/routines/[id]`).
*   **Tap Quick Action (Log Comida):**
    *   Navegación: Abre el Chat (`/chat`) con el prompt de cámara activado automáticamente.

## 5. Estados de Pantalla
*   **New User:** No muestra gráficas. Muestra "Setup your first routine" en la Hero Card.
*   **Rest Day:** Hero Card muestra "Día de Descanso / Recuperación Activa".

## 6.5 Interacción con Lógica (Contratos para Simulación V0)
*   **Funciones Lógicas Esperadas:**
    *   `getDashboardData()`: Promise<{ user, nextWorkout, weeklyStats }>.
*   **Modelos de Datos:**
    *   `NextWorkout`: `{ id, name, durationMin, muscleGroup }`.
    *   `WeeklyStats`: `{ daysTrained: [bool], totalVolume: number, currentWeight: number }`.

## 7. Referencias de Estilo
*   **Gradientes:** Uso de gradientes naranjas para indicar "Acción Sugerida".
*   **Iconografía:** Lucide `Activity`, `Calendar`, `Zap`.

## 8. Checklist de Implementación
| Status      | Tarea                                                                  |
|-------------|------------------------------------------------------------------------|
| ⬜ Pendiente | Implementar Layout con Bottom Navigation Bar.                          |
| ⬜ Pendiente | Componente `HeroCard` dinámico (estado Active/Rest).                   |
| ⬜ Pendiente | Componente `StreakWidget`.                                             |

## 9. Especificaciones y Relaciones Clave
*   **Especificación Lógica V1:** [logic_dashboard.md](./logic_dashboard.md)
