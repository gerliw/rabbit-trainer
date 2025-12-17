# Styleguide & Design System

## 1. Tokens de Diseño

### Colores (Tailwind Palette)
Usamos una paleta oscura "Dark Mode" por defecto para transmitir elegancia y foco.

*   **Backgrounds:**
    *   `bg-slate-950` (Main App Background)
    *   `bg-slate-900` (Cards / Surfaces)
    *   `bg-slate-800` (Secondary Surfaces / Hovers)

*   **Primary (Brand):**
    *   `text-orange-500` / `bg-orange-500` (Rabbit Orange - Energía)
    *   `text-orange-400` (Hover/Highlights)

*   **Text:**
    *   `text-slate-50` (Headings)
    *   `text-slate-300` (Body)
    *   `text-slate-500` (Muted / Labels)

*   **Status:**
    *   `text-green-500` (Success/Good Form)
    *   `text-red-500` (Error/Injury Warning)
    *   `text-blue-500` (Info/AI Thinking)

### Tipografía
*   **Font Family:** `Inter` (Sans-serif standard) o `Geist Sans`.
*   **Sizes:**
    *   `text-xs`: Labels, timestamps.
    *   `text-sm`: Body secondary.
    *   `text-base`: Body primary.
    *   `text-lg`: Card titles.
    *   `text-xl`: Section headers.
    *   `text-2xl`: Page headers.

## 2. Componentes Base (Átomos)

### Botones (`AppButton`)
*   **Variants:** `primary`, `secondary`, `ghost`, `danger`.
*   **Sizes:** `sm`, `md`, `lg`.
*   **Behavior:** Scale on active (tap).

### Inputs (`AppInput`)
*   Dark theme inputs with `border-slate-700` and `focus:border-orange-500`.

### Tarjetas (`Card`)
*   `bg-slate-900`, `rounded-xl`, `border border-slate-800`.
*   Padding standard: `p-4` or `p-6`.

## 3. Layouts Comunes

### Mobile Shell
*   Bottom Navigation Bar (fijo).
*   Header con "Rabbit Avatar".
*   Content Area scrollable.

### Desktop/Web Shell
*   Sidebar Navigation (izquierda).
*   Main Content Area (centro).
*   Right Sidebar (Contexto/Detalles - opcional).
