# Landing Page - Logic Specification (V1)

## 1. Overview
*   **Propósito:** Gestionar el enrutamiento y posibles interacciones de marketing (newsletter, waitlist) en la landing pública.
*   **UI Relacionada:** [Enlace a `screen_landing.md`](screen_landing.md)

## 2. Data Models & State
*   **Estado Local:** Ninguno complejo.
*   **Estado Global:** Sesión de usuario (verificar si ya está logueado para redirigir al Dashboard directamente).

## 3. Core Business Logic Flow

### A. Redirección de Usuario Autenticado
1.  **Trigger:** Carga de la página `/`.
2.  **Proceso:** Verificar cookie/token de Supabase Auth.
3.  **Resultado:**
    *   Si hay sesión activa -> Redirigir a `/app/dashboard`.
    *   Si no -> Mostrar Landing Page.

### B. Navegación a Auth
1.  **Trigger:** Click en "Comenzar Gratis".
2.  **Acción:** `router.push('/auth/register')`.

## 4. API Interactions
*   **Supabase Auth:** `supabase.auth.getSession()` para la comprobación inicial.

## 7. Development Checklist
*   [ ] Implementar redirección automática si el usuario ya tiene sesión.
*   [ ] Configurar rutas públicas vs privadas en el Router.
