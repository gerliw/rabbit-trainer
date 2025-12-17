# Manual del Sistema de Documentación: Context Driven Development (CDD)

Este documento define el estándar absoluto para la creación, mantenimiento y estructura de la documentación técnica en el proyecto **Rabbit Trainer AI**.

## 1. Filosofía y Principios Fundamentales

El proyecto se rige por una Separación Estricta de Responsabilidades dividida en dos fases de documentación que ocurren antes de escribir código funcional.

### 1.1. Las Dos Fases de la Verdad

*   **Fase V0 - "UI Maquette" (La Promesa Visual):**
    *   **Objetivo:** Definir CÓMO se ve y CÓMO interactúa el usuario.
    *   **Restricción Crítica:** Agnóstica del backend real.
    *   **Salida:** Archivos `screen_*.md` y `flow_*.md`.

*   **Fase V1 - "Logic Specification" (La Implementación Real):**
    *   **Objetivo:** Definir CÓMO funciona el sistema internamente.
    *   **Restricción Crítica:** Debe cumplir los contratos de la Fase V0.
    *   **Salida:** Archivos `logic_*.md`.

### 1.2. La Regla de Oro del Contexto

> "Si no está en `ai/context/`, no existe."

## 2. Arquitectura de Directorios

La documentación se organiza separando las "Reglas" del "Contenido de la App".

*   **Raíz de Contexto (`ai/context/`):**
    *   `rules.md`: Este manual de instrucciones.

*   **Raíz de App (`ai/context/app/`):**
    *   `context.md`: Estado actual, stack y visión global.
    *   `plan.md`: Objetivos de negocio y visión del producto.
    *   `styleguide.md`: Sistema de diseño (Tokens, Colores, Tipografía).
    *   `features_index.md`: Índice maestro de especificaciones.
    *   `roadmap.md`: Rastreo de progreso unificado.

*   **Módulos de Funcionalidad (`ai/context/app/features/[modulo]/`):**
    *   Se permite y recomienda el uso de subcarpetas por módulo (ej. `chat/`, `workout/`, `landing/`).
    *   Dentro de cada carpeta residen los pares `screen_*.md` y `logic_*.md`.

## 3. Protocolo de Trabajo Iterativo (Por Módulo)

Para desarrollar una nueva funcionalidad o módulo, se debe seguir estrictamente este ciclo:

1.  **Definición Visual (Spec V0):** Crear `screen_[nombre].md` en la carpeta del módulo.
2.  **Implementación Visual (Code V0):** (Paso de desarrollo) Crear la UI mockeada basada en la spec.
3.  **Definición Lógica (Spec V1):** Crear `logic_[nombre].md` detallando la conexión real.
4.  **Implementación Lógica (Code V1):** (Paso de desarrollo) Conectar la UI al backend real.

## 4. Plantillas Maestras

### 4.1. Plantilla: context.md
Ubicación: `ai/context/app/context.md`

```markdown
# Contexto General del Proyecto: Rabbit Trainer AI

## Estado de Versión
* **Versión Actual:** `v0.1.0` (En diseño)

## 1. Introducción
[Resumen ejecutivo]

## 2. Stack Tecnológico
* **Frontend:** React / React Native
* **Backend:** Supabase (Postgres, Auth, Edge Functions)
* **AI:** Gemini 1.5 Pro/Flash
```

### 4.2. Plantilla: screen_*.md (UI)
Ubicación: `ai/context/app/features/[modulo]/screen_[nombre].md`

```markdown
# [Nombre Pantalla] - UI Specification (V0 Maquette)

## 1. Propósito
* **User Goal:** [Objetivo]

## 2. Visual Elements & Layout
*(Referencia a `../../styleguide.md`)*
* **Layout:** [Descripción o ASCII]

## 3. Interacción
* **Acciones:** [Clicks, Gestos]

## 4. Contrato de Datos (Mocks)
* **Datos requeridos:** [JSON structure simulado]
```

### 4.3. Plantilla: logic_*.md (Backend)
Ubicación: `ai/context/app/features/[modulo]/logic_[nombre].md`

```markdown
# [Nombre Feature] - Logic Specification (V1)

## 1. Overview
* **Propósito:** [Conexión con backend]
* **UI Relacionada:** [Enlace relativo a `screen_*.md`]

## 2. Data Models (Supabase)
* **Tablas:** [Esquema SQL]
* **RLS Policies:** [Seguridad]

## 3. Algoritmos y Flujos
* **Edge Functions:** [Lógica de servidor]
* **AI Integration:** [Prompts y Modelos]
```

## 5. Reglas de Vinculación

*   Usar rutas relativas para los enlaces.
*   Desde una feature hacia styleguide: `../../styleguide.md`.
*   Desde una feature hacia otra feature: `../[otro_modulo]/screen_*.md`.
