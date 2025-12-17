# Auth - UI Specification (V0 Maquette)

## 1. Propósito
*   **User Goal:** Crear una cuenta nueva o acceder a una existente de forma segura.
*   **Key UI Features:** Formulario limpio, opción de Social Login (Google/Apple).

## 2. Visual Elements & Layout
*(Referencia a `../../styleguide.md`)*

### Pantalla Login / Register (Toggleable)
*   **Header:** Logo de Rabbit Trainer y Título ("Bienvenido de nuevo" o "Únete al equipo").
*   **Social Buttons:** Botones grandes de "Continuar con Google" y "Continuar con Apple".
*   **Divider:** "O usa tu email".
*   **Formulario:**
    *   Input Email.
    *   Input Password.
    *   Botón Submit (Primary).
*   **Toggle:** "¿No tienes cuenta? Regístrate" / "¿Ya tienes cuenta? Inicia sesión".

## 3. User Interactions
*   **Submit Form:**
    *   Muestra loader en el botón.
    *   En éxito: Redirige a `/onboarding` (si es nuevo) o `/dashboard`.
    *   En error: Muestra mensaje toast (`styleguide: error`).

## 6.5 Interacción con Lógica (Contratos V0)
*   **Métodos Esperados:**
    *   `signInWithEmail(email, password)`
    *   `signUpWithEmail(email, password)`
    *   `signInWithOAuth(provider)`
*   **Estados de Vista:** `isLoading`, `errorMessage`.

## 9. Key Specifications & Relations
*   **Lógica Relacionada:** [Enlace a `logic_auth_security.md`](logic_auth_security.md)
