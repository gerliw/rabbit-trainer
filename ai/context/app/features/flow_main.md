# Flujo Principal de la Aplicación (User Journey)

Este documento describe la navegación macro entre los distintos módulos de la aplicación.

## Diagrama de Flujo Global

```text
[Visitante]
     |
     v
+----------------+
|  Landing Page  | (features/landing)
+----------------+
     |
     | "Comenzar Gratis"
     v
+----------------+       Si ya tiene cuenta
|  Auth (Login)  | ------------------------+
+----------------+                         |
     |                                     |
     | Nuevo Registro                      |
     v                                     |
+----------------+                         |
|   Onboarding   | (features/onboarding)   |
| (Wizard 4 Pasos)|                        |
+----------------+                         |
     |                                     |
     | "Conocer a Rabbit"                  |
     v                                     |
+----------------+ <-----------------------+
|   Dashboard    | (features/dashboard)
| (Home Screen)  |
+----------------+
     |
     +-----------------------------------------+
     |                                         |
     | "Hablar"                                | "Iniciar Rutina"
     v                                         v
+----------------+                      +----------------+
|   Chat Core    |                      |  Workout Mode  | (features/workout)
|  (Multimodal)  |                      | (Active Session)|
+----------------+                      +----------------+
                                               |
                                               | Fin Sesión
                                               v
                                        +----------------+
                                        |  Resumen /     |
                                        |  Feedback      |
                                        +----------------+
                                               |
                                               v
                                        (Vuelta al Dashboard)
```

## Descripción de Transiciones

### 1. Adquisición (Landing -> Auth)
*   El usuario llega a la Landing pública.
*   Cualquier intento de acción (CTA) redirige al flujo de autenticación `/auth`.

### 2. Activación (Auth -> Onboarding)
*   Tras un registro exitoso (`SignUp`), el sistema verifica el flag `onboarding_completed`.
*   Si es `FALSE` -> Redirige forzosamente a `/onboarding`.
*   Si es `TRUE` (Login recurrente) -> Redirige a `/dashboard`.

### 3. Retención (Loop Principal)
*   **Dashboard:** Es el "Hub" central. Desde aquí se ramifica la experiencia.
*   **Chat:** Se puede acceder en cualquier momento (icono flotante o barra de navegación). Es persistente.
*   **Workout:** Es un modo inmersivo. Una vez iniciado, bloquea la navegación libre para enfocar al usuario en el entrenamiento hasta que finalice.

### 4. Guardado de Datos (Persistencia)
*   **Onboarding:** Guarda perfil estático en `users` y primera memoria en `memories`.
*   **Chat:** Guarda cada mensaje en `chat_history`.
*   **Workout:** Guarda sets en `workout_sets` y finaliza sesión en `workouts`.
