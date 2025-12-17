# Contexto General del Proyecto: Rabbit Trainer AI

## Estado de Versión
* **Versión Actual:** `v0.0.1` (Iniciando Desarrollo)
* **Especificación Base:** [Spec V1](./spec_v1.md)

## 1. Introducción
Rabbit Trainer es un ecosistema de entrenamiento y bienestar basado en Inteligencia Artificial Generativa. A diferencia de las apps de fitness tradicionales estáticas, Rabbit actúa como un entrenador personal proactivo y conversacional que acompaña al usuario 24/7. Su propuesta de valor reside en la hiper-personalización: entiende el contexto del usuario, analiza su técnica mediante visión artificial, ajusta la nutrición dinámicamente y ofrece soporte motivacional en tiempo real.

## 2. Stack Tecnológico

### Frontend (Web/Mobile)
*   **Framework:** Next.js 14+ (App Router)
*   **Styling:** Tailwind CSS + Lucide Icons
*   **State Management:** Zustand (Stores Globales) + React Context (UI Local)
*   **Data Fetching:** SWR o TanStack Query (para llamadas a API/Supabase)

### Backend (Serverless)
*   **Plataforma:** Supabase
*   **Base de Datos:** PostgreSQL
*   **Auth:** Supabase Auth (RLS activo)
*   **AI Engine:** Google Gemini 1.5 Pro/Flash (vía Edge Functions)
*   **Vector Store:** pgvector (Embeddings en Postgres)
*   **Storage:** Supabase Storage (Buckets privados por usuario)

## 3. Estructura de Proyecto (Monorepo-like)
```
src/
├── app/                 # Next.js App Router (Pages & Layouts)
├── components/          # Shared UI Components (Design System)
│   ├── ui/              # Atoms (Buttons, Inputs - Shadcn-like)
│   └── layout/          # Organisms (Navbar, Sidebar)
├── features/            # Feature-based Modules
│   ├── landing/         # Landing Page components
│   ├── onboarding/      # Wizard Flow
│   ├── chat/            # Agent Interface
│   └── ...
├── lib/                 # Core Logic & Utilities
│   ├── agent/           # Agent Tools & Prompts
│   ├── supabase/        # Client & Types
│   └── utils.ts         # Helper functions
└── stores/              # Global State (Zustand)
```
