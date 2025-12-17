# Onboarding - Logic Specification (V1)

## 1. Overview
*   **Propósito:** Persistir el perfil físico del usuario e inicializar la memoria del agente.
*   **UI Relacionada:** [Enlace a `screen_onboarding.md`](screen_onboarding.md)

## 2. Data Models (Supabase)

### Tabla `users` (Update)
Se actualizan las columnas del perfil base:
*   `birth_date` (calculado aprox desde edad o guardado directo).
*   `weight_kg` (Decimal).
*   `height_cm` (Int).
*   `fitness_goal` (Enum: fat_loss, muscle, etc.).
*   `experience_level` (Enum).
*   `equipment_available` (Array Text).
*   `onboarding_completed` (Boolean -> TRUE).

### Tabla `memories` (Insert Inicial)
La información de "Lesiones" es crítica y compleja, por lo que se guarda doble:
1.  Como texto crudo en `user_profile` (opcional).
2.  **CRÍTICO:** Se genera una memoria vectorial inicial.

## 3. Core Business Logic Flow

### A. Guardado de Datos (Submit Final)
1.  **Trigger:** Usuario pulsa "Conocer a Rabbit" en el último paso.
2.  **Acción 1 (Update SQL):**
    ```javascript
    const { error } = await supabase
      .from('users')
      .update({
        weight_kg: form.weight,
        height_cm: form.height,
        fitness_goal: form.goal,
        experience_level: form.level,
        equipment_available: form.equipment,
        onboarding_completed: true
      })
      .eq('id', userId);
    ```

### B. Inicialización de Memoria (Lesiones)
Si el usuario reportó lesiones:
1.  **Llamada a Edge Function:** `init-memory`.
2.  **Proceso:**
    *   Texto: "El usuario reporta dolor lumbar ocasional."
    *   Generar Embedding (Gemini).
    *   Insertar en tabla `memories` con etiqueta `type: 'injury'`.
    *   *Objetivo:* Que la primera vez que pida una rutina, el sistema recupere este dato automáticamente.

## 4. Error Handling
*   **Fallo de Red:** Si falla el update, mostrar alerta y no redirigir. Permitir reintentar.

## 7. Development Checklist
*   [ ] Añadir columnas necesarias a la tabla `users` en DB.
*   [ ] Implementar servicio `OnboardingService.submit()`.
*   [ ] Verificar que el flag `onboarding_completed` desbloquea el Dashboard.
