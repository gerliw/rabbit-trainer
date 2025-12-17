# Landing Page - Logic Specification (V1)

## 1. Overview
*   **Propósito:** Gestionar la navegación hacia la autenticación y presentar información estática.
*   **UI Relacionada:** [screen_landing.md](./screen_landing.md)

## 2. Data Models
*   No interactúa con DB directamente en esta fase.
*   Usa constantes de configuración para Precios y Features.

## 3. Algoritmos y Flujos

### 3.1. Navigation Logic
*   **Al hacer click en "Empezar":**
    *   Verificar si hay sesión activa (Check Auth).
    *   Si SI -> Redirect `/dashboard`.
    *   Si NO -> Redirect `/onboarding` (o `/login`).

### 3.2. Analytics (Futuro)
*   Tracking de clicks en CTA.
