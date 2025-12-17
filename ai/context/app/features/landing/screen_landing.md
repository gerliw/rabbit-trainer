# Landing Page - UI Specification (V0 Maquette)

## 1. Propósito (User & UI Perspective)
*   **User Goal:** Entender qué es Rabbit Trainer, su valor diferencial y registrarse para empezar.
*   **Business Goal:** Conversión de visitantes a usuarios registrados.

## 2. Visual Elements & Layout
*(Referencia a `../../styleguide.md`)*

### Layout (Vertical Scroll)

1.  **Hero Section (Above the fold):**
    *   **Headline:** "Tu Entrenador Personal de Élite. 24/7. Potenciado por IA."
    *   **Subheadline:** "Entrenamiento adaptativo, corrección de técnica por visión y nutrición en tiempo real. Sin formularios aburridos."
    *   **CTA Principal:** Botón "Comenzar Gratis" (Naranja/Primary).
    *   **Visual:** Mockup del chat de la app mostrando una corrección de técnica o un gráfico de progreso.

2.  **Value Proposition (Features):**
    *   **Grid de 3 Tarjetas:**
        *   **Icono Cerebro:** "Hiper-Personalizado. Recuerda tus lesiones y metas."
        *   **Icono Ojo/Cámara:** "Corrección de Técnica. Sube un video y recibe feedback experto."
        *   **Icono Voz:** "Habla, no escribas. Registro de sets por voz mientras entrenas."

3.  **How it Works (Paso a paso):**
    *   1. Chat inicial para definir objetivos.
    *   2. Recibe tu plan diario.
    *   3. Entrena con feedback en vivo.

4.  **Pricing Section:**
    *   **Plan Free:** Acceso a chat básico y registro.
    *   **Plan Pro (Rabbit Elite):** Vision analysis ilimitado, rutinas avanzadas, memoria a largo plazo.
    *   **CTA Secundario:** "Ver Planes".

5.  **Footer:** Enlaces legales, Redes sociales.

## 3. User Interactions & Navigation
*   **CTA "Comenzar Gratis":** Navega a `/auth/register`.
*   **Link "Ya tengo cuenta":** Navega a `/auth/login`.

## 4. Screen States
*   **Responsive:** Adaptable a Móvil (Stack vertical) y Desktop (Grid horizontal).

## 6.5 Interacción con Lógica (Contratos V0)
*   No requiere carga de datos complejos iniciales, es contenido estático.
*   Acciones de navegación simples.

## 9. Key Specifications & Relations
*   **Lógica Relacionada:** [Enlace a `logic_landing.md`](logic_landing.md)
