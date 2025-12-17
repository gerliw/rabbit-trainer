# Índice de Funcionalidades (Features Index)

Este documento centraliza el acceso a todas las especificaciones del sistema.

## 0. Documentación Base
*   [Contexto del Proyecto](context.md)
*   [Plan de Producto](plan.md)
*   [Guía de Estilos](styleguide.md)
*   [Roadmap General](roadmap.md)

## 1. Módulos de Usuario (Features)

| Módulo | UI Spec (V0) | Logic Spec (V1) | Descripción |
| :--- | :--- | :--- | :--- |
| **Landing** | [Screen](features/landing/screen_landing.md) | [Logic](features/landing/logic_landing.md) | Página pública y conversión. |
| **Auth** | [Screen](features/auth/screen_login.md) | [Logic](features/auth/logic_auth_security.md) | Login, Registro, Seguridad RLS. |
| **Dashboard** | [Screen](features/dashboard/screen_home.md) | [Logic](features/dashboard/logic_daily_insights.md) | Resumen diario, Insights. |
| **Workout** | [Screen](features/workout/screen_active_session.md) | [Logic](features/workout/logic_workout_engine.md) | Flujo de entrenamiento en vivo. |

## 2. Módulo Core: Rabbit Chat

| Componente | Spec File | Descripción |
| :--- | :--- | :--- |
| **Interfaz** | [screen_chat.md](features/chat/screen_chat.md) | UI de chat, voz y media. |
| **Orquestador** | [logic_chat_orchestrator.md](features/chat/logic_chat_orchestrator.md) | Cerebro de Edge Functions y Gemini. |
| **Memoria** | [logic_memory_system.md](features/chat/logic_memory_system.md) | **RAG, Vectores y Persistencia.** |
| **Multimodal** | [logic_multimodal.md](features/chat/logic_multimodal.md) | Audio (STT/TTS) y Visión. |
