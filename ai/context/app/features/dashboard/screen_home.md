# Dashboard - UI Specification (V0 Maquette)

## 1. Propósito
*   **User Goal:** Ver un resumen rápido de mi estado actual, recibir mi "misión" del día y acceder rápidamente al chat o entrenamiento.
*   **Key UI Features:** Saludo contextual, Tarjeta "Daily Insight" destacada, Gráficos sparkline de progreso.

## 2. Visual Elements & Layout
*(Referencia a `../../styleguide.md`)*

### Layout
1.  **Header:**
    *   Saludo: "Buenos días, [Nombre]".
    *   Avatar de usuario (Click -> Perfil).
2.  **Daily Insight Card (Hero Element):**
    *   Fondo gradiente sutil.
    *   Icono (según tipo: Descanso, Intensidad, Nutrición).
    *   Texto generado por AI: "Hoy prioriza movilidad. Tu sueño fue corto anoche."
3.  **Quick Actions (Botones):**
    *   [Hablar con Rabbit] (Botón grande flotante o central).
    *   [Iniciar Rutina Hoy] (Si hay una programada).
4.  **Resumen Semanal:**
    *   Gráfico de barras simple: Días entrenados vs Meta.
    *   Peso actual (Tendencia).

## 3. User Interactions
*   **Click en Insight:** Abre detalle o chat relacionado.
*   **Click en "Hablar con Rabbit":** Navega a `/chat` con foco en input de voz.

## 6.5 Interacción con Lógica (Contratos V0)
*   **Datos Esperados:**
    *   `userName`: String.
    *   `dailyInsight`: { text, type, icon }.
    *   `weeklyProgress`: Array<DayStatus>.
*   **Estados:** `isLoadingInsight`.

## 9. Key Specifications & Relations
*   **Lógica Relacionada:** [Enlace a `logic_daily_insights.md`](logic_daily_insights.md)
