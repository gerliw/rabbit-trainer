# Landing Page - UI Specification (V0 Maquette)

## 1. Propósito
*   **User Goal:** Entender qué es Rabbit Trainer, ver su valor (entrenamiento AI, corrección de visión), y registrarse.
*   **Business Goal:** Convertir visitantes en usuarios registrados (CTA "Empezar Ahora").

## 2. Visual Elements & Layout

### 2.1. Hero Section
*   **Layout:** Full screen height (`h-screen`).
*   **Visual:** Fondo oscuro con gradiente sutil naranja.
*   **Copy:**
    *   H1: "Tu Entrenador Personal de IA. 24/7."
    *   Sub: "Rutinas adaptativas, corrección de técnica por visión y nutrición inteligente."
*   **CTA:** Botón Grande "Entrenar con Rabbit" (Primary).

### 2.2. Features Grid (Bento Grid style)
*   **Card 1 (Core):** "Chat Natural" - Icono de Chat.
*   **Card 2 (Vision):** "Corrección de Técnica" - Icono de Ojo/Cámara.
*   **Card 3 (Smart):** "Rutinas que se adaptan" - Icono de Gráfico.

### 2.3. Pricing Section
*   **Plan Free:** "Básico" - Rutinas generadas, Chat limitado.
*   **Plan Pro:** "Atleta" - Visión ilimitada, Voz, Historial completo.

### 2.4. Footer
*   Links legales, Contacto.

## 3. Interacción
*   **Click CTA:** Navega a `/onboarding`.
*   **Scroll:** Animaciones de entrada (fade-in) para las cards.

## 4. Contrato de Datos (Mocks)
No requiere datos dinámicos complejos para V0, es contenido estático (`const LANDING_DATA`).
