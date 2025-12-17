# Onboarding Wizard - UI Specification (V0 Maquette)

## 1. Propósito
*   **User Goal:** Configurar el perfil inicial para que Rabbit pueda generar un plan personalizado.
*   **Business Goal:** Capturar datos críticos (Peso, Altura, Objetivos, Equipamiento) para el "Cold Start" del Agente.

## 2. Visual Elements & Layout
*   **Layout:** Centered Wizard Card con barra de progreso superior.
*   **Steps:**
    1.  **Welcome:** Introducción breve.
    2.  **Bio:** Inputs para Edad, Peso, Altura, Género.
    3.  **Goals:** Selección de objetivo (Fuerza, Hipertrofia, Pérdida de grasa, Resistencia).
    4.  **Injuries:** Checkbox/Textarea para lesiones existentes.
    5.  **Equipment (The Scan):**
        *   Área de "Drag & Drop" o "Tomar Foto".
        *   Lista visual de items detectados (Mock: "Mancuernas", "Barra", "Banco").
        *   Botón "Confirmar Inventario".
    6.  **Summary:** Resumen y botón "Crear mi Plan".

## 3. Interacción
*   **Next/Back:** Navegación entre pasos.
*   **Validation:** Deshabilitar "Next" si faltan campos obligatorios.
*   **Equipment Mock:** Al subir *cualquier* foto, mostrar un spinner de "Analizando..." por 2s y luego mostrar una lista predefinida de items.

## 4. Contrato de Datos (Mocks)
*   `MOCK_DETECTED_EQUIPMENT`: `['Dumbbells', 'Bench', 'Pull-up Bar']`.
