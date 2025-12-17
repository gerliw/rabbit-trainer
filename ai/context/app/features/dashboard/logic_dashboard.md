# Dashboard Logic - Especificación Lógica (V1)

## 1. Overview
*   **Propósito:** Agregar datos de múltiples fuentes (Rutinas, Entrenamientos, Perfil) para presentar un resumen ejecutivo del estado del usuario.
*   **UI Relacionada:** [screen_dashboard.md](./screen_dashboard.md)

## 2. Data Models (Aggregation)
No hay una tabla "dashboard". Los datos se calculan al vuelo o se leen de vistas materializadas.

### 2.1. Queries Clave
*   **`get_next_workout`:**
    *   Consulta `routines` para ver el plan activo.
    *   Consulta `workouts` para ver qué fue lo último hecho.
    *   Calcula el siguiente día en la secuencia (ej. Si hizo Día 1, toca Día 2).
*   **`get_weekly_stats`:**
    *   `SELECT count(*) FROM workouts WHERE completed_at > (NOW() - INTERVAL '7 days')`.
    *   Calcula el `total_volume` sumando `volume_load` de esas sesiones.

### 2.2. Daily Insight (AI Generated)
*   Tabla: `daily_insights`
    *   `user_id`: uuid
    *   `date`: date
    *   `content`: text (El mensaje motivacional)
    *   `type`: 'recovery' | 'motivation' | 'tip'
*   **Generación:** Un Cron Job (o Edge Function activada al primer login del día) genera este texto basado en el historial reciente (ej. "Ayer entrenaste duro, hoy prioriza el sueño").

## 3. Algoritmos y Flujos

### 3.1. Dashboard Load Logic
1.  **Auth Check:** Verificar usuario.
2.  **Parallel Fetch:**
    *   A: `fetchUserProfile` (Nombre).
    *   B: `fetchActiveRoutine` (Para la Hero Card).
    *   C: `fetchWeeklyStats`.
    *   D: `fetchDailyInsight` (Si no existe para hoy, mostrar placeholder o generar al vuelo).
3.  **Data Mashing:** Combinar todo en un objeto `DashboardViewModel`.
4.  **Render:** Entregar al cliente.

### 3.2. "Quick Actions" Routing
*   La lógica del dashboard actúa como "Router Inteligente".
*   Si usuario clickea "Log Comida", el dashboard pre-configura el estado del Chat (`setInitialMode('nutrition_camera')`) antes de navegar.

## 4. Edge Functions
*   **`generate-daily-insight`:**
    *   Input: `user_id`.
    *   Process: Leer últimos 3 workouts + perfil. Preguntar a Gemini: "Dames una frase corta motivacional para este usuario".
    *   Output: Texto insertado en DB.

## 5. Manejo de Errores
*   **Sin Rutina:** Si `fetchActiveRoutine` devuelve null, el Dashboard cambia a estado "Onboarding" y sugiere "Habla con Rabbit para crear tu plan".

## 6. Diagrama de Flujo de Datos
```mermaid
graph TD
    User[Usuario] -->|Login| Dash[Dashboard UI]
    Dash -->|Request| API[Supabase API]
    API -->|Query| Users[Table: Users]
    API -->|Query| Routines[Table: Routines]
    API -->|Query| Workouts[Table: Workouts]
    API -->|Gen AI| Insight[Edge Func: Daily Insight]
    Users & Routines & Workouts & Insight -->|JSON| Dash
```
