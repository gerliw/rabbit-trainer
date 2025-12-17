# Onboarding Wizard - Logic Specification (V1)

## 1. Overview
*   **Propósito:** Gestionar el estado multipaso y persistir el perfil del usuario.
*   **UI Relacionada:** [screen_onboarding.md](./screen_onboarding.md)

## 2. Data Models (State Store)
*   **User Profile Store:**
    *   `biometrics`: { weight, height, age, gender }
    *   `goals`: string[]
    *   `injuries`: string[]
    *   `equipment`: string[] (Lista de items)

## 3. Algoritmos y Flujos

### 3.1. Equipment Analysis (Simulado en V0, Real en V1)
*   **Input:** Archivo de imagen.
*   **Process (Mock):** `setTimeout(2000)` -> Return `['Mancuernas', 'Barra']`.
*   **Process (Real):** Upload to Storage -> Call Edge Function `analyze-equipment` -> Gemini Vision -> Return JSON.

### 3.2. Final Submission
*   **Action:** Click "Crear Plan".
*   **Logic:**
    1.  Guardar `users` row.
    2.  Guardar `user_equipment` rows.
    3.  Disparar (async) la creación de la `Routine V1` inicial.
    4.  Redirect to `/dashboard` (o `/chat` para bienvenida).
