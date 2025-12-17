# Guía de Estilos (Styleguide) - Rabbit Trainer AI

Esta guía define los tokens visuales base para la interfaz. Se implementará utilizando **Tailwind CSS**.

## 1. Filosofía de Diseño
*   **Concepto:** "Energía Controlada".
*   **Estética:** Moderna, limpia, "Dark Mode" por defecto para reducir fatiga visual y ahorrar batería en gimnasios.
*   **Personalidad:** Profesional, Tecnológica, pero Accesible.

## 2. Paleta de Colores (Theme Tokens)

### Primary (Brand)
*   `primary-500`: `#F97316` (Orange-500) - Energía, acción, vitalidad.
*   `primary-600`: `#EA580C` (Orange-600) - Hover states.

### Secondary (Accent)
*   `secondary-500`: `#10B981` (Emerald-500) - Éxito, salud, nutrición.
*   `secondary-400`: `#34D399` (Emerald-400).

### Backgrounds (Dark Theme)
*   `bg-main`: `#0F172A` (Slate-900) - Fondo principal.
*   `bg-card`: `#1E293B` (Slate-800) - Tarjetas y paneles.
*   `bg-input`: `#334155` (Slate-700) - Campos de texto.

### Typography Colors
*   `text-primary`: `#F8FAFC` (Slate-50) - Títulos y texto principal.
*   `text-secondary`: `#94A3B8` (Slate-400) - Subtítulos y metadatos.
*   `text-muted`: `#64748B` (Slate-500) - Placeholders.

### Feedback
*   `error`: `#EF4444` (Red-500) - Errores críticos, dolor agudo.
*   `warning`: `#F59E0B` (Amber-500) - Precaución técnica.
*   `success`: `#22C55E` (Green-500) - PRs, completado.

## 3. Tipografía
*   **Font Family:** `Inter`, `Roboto`, o System Sans-Serif.
*   **H1 (Headers):** Bold, Tight tracking.
*   **Body:** Regular, Readable line-height.
*   **Monospace:** Para datos numéricos de entrenamiento (Reps/Peso).

## 4. Componentes Base (Tailwind Classes)

### Botones
*   **Primary Button:** `bg-primary-500 hover:bg-primary-600 text-white font-bold py-3 px-6 rounded-lg transition-all`
*   **Secondary Button:** `bg-transparent border border-slate-600 text-slate-300 hover:border-slate-400 py-3 px-6 rounded-lg`
*   **Voice Action:** `rounded-full p-4 bg-primary-500 shadow-lg shadow-primary-500/50` (Botón flotante de micrófono).

### Tarjetas (Cards)
*   **Standard Card:** `bg-bg-card rounded-xl p-5 shadow-sm border border-slate-700/50`.

### Inputs
*   **Chat Input:** `bg-bg-input text-white rounded-full px-5 py-3 focus:ring-2 focus:ring-primary-500 outline-none`.
