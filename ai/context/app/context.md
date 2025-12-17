# Contexto General del Proyecto: Rabbit Trainer AI

## Estado de Versión
* **Versión Actual:** `v0.1.0` (Fase de Especificación y Documentación)
* **Estado:** Inicialización de arquitectura y diseño.

## 1. Introducción
Rabbit Trainer es un ecosistema de entrenamiento y bienestar basado en Inteligencia Artificial Generativa. Actúa como un entrenador personal proactivo y conversacional que acompaña al usuario 24/7, ofreciendo hiper-personalización mediante visión artificial, ajuste dinámico de nutrición y soporte motivacional en tiempo real.

## 2. Fases del Proyecto
*   **Fase 1 (MVP):** Chat conversacional, Dashboard inteligente, Entrenamiento en vivo con voz, y Sistema de memoria a largo plazo.
*   **Fase 2:** Integraciones avanzadas, gamificación social.

## 3. Stack Tecnológico

### Frontend (Cliente)
*   **Framework:** React (Web) / React Native (Móvil).
*   **Estilos:** Tailwind CSS.
*   **Estado:** React Query / Zustand.

### Backend (Serverless - Supabase)
*   **Auth:** Supabase Auth (Email, Social).
*   **Database:** PostgreSQL.
*   **Vector Store:** pgvector (Embeddings para memoria).
*   **Storage:** Supabase Storage (Fotos/Videos).
*   **Lógica:** Supabase Edge Functions (Deno/TypeScript).

### Inteligencia Artificial
*   **Core Model:** Gemini 1.5 Pro (Razonamiento complejo, Audio nativo).
*   **Vision/Video:** Gemini 1.5 Flash (Análisis de técnica en video).
