# Auth - Logic Specification (V1)

## 1. Overview
*   **Propósito:** Gestionar la identidad del usuario y asegurar sus datos.
*   **UI Relacionada:** [Enlace a `screen_login.md`](screen_login.md)

## 2. Data Models & State (Supabase)

### Tabla `auth.users` (Administrada por Supabase)
*   ID, Email, Encrypted Password, Metadata.

### Tabla `public.users` (Perfil Público/Extendido)
*   `id` (UUID, FK a auth.users, Primary Key).
*   `full_name` (Text).
*   `avatar_url` (Text).
*   `onboarding_completed` (Boolean).
*   `created_at` (Timestamp).

## 3. Core Business Logic Flow

### A. Registro (Sign Up)
1.  **Llamada:** `supabase.auth.signUp({ email, password })`.
2.  **Trigger (Postgres):** Un `trigger` en Postgres detecta la inserción en `auth.users` e inserta automáticamente una fila en `public.users`.
3.  **Redirección:** A `/onboarding` para completar perfil físico.

### B. Login (Sign In)
1.  **Llamada:** `supabase.auth.signInWithPassword(...)`.
2.  **Redirección:** A `/dashboard`.

## 4. Seguridad (Row Level Security - RLS)
**CRÍTICO:** Implementar políticas RLS estrictas.

*   **Tabla `users`:**
    *   `SELECT`: `auth.uid() = id` (Solo el usuario ve su perfil).
    *   `UPDATE`: `auth.uid() = id`.
*   **Tabla `workouts`, `chat_history`, `memories`:**
    *   Todas deben tener política: `USING (auth.uid() = user_id)`.

## 7. Development Checklist
*   [ ] Configurar Proyecto Supabase.
*   [ ] Habilitar Providers (Email, Google).
*   [ ] Escribir SQL para Trigger `on_auth_user_created`.
*   [ ] Aplicar RLS Policies en todas las tablas.
