# Chat - UI Specification (V0 Maquette)

## 1. Propósito
*   **User Goal:** Conversar naturalmente con el entrenador para pedir consejos, ajustar rutinas o recibir motivación.
*   **Key UI Features:** Interfaz tipo chat (burbujas), soporte de medios (fotos/video), modo "Voz Activa".

## 2. Visual Elements & Layout
*(Referencia a `../../styleguide.md`)*

### Layout Principal
1.  **Chat Area (Scrollable):**
    *   **Assistant Bubble:** Alineado izq, fondo gris oscuro (`bg-card`). Avatar de Rabbit.
    *   **User Bubble:** Alineado der, fondo naranja (`primary-500`).
    *   **Media Preview:** Imágenes o miniaturas de video dentro de las burbujas.
2.  **Input Area (Sticky Bottom):**
    *   **Botón (+):** Despliega menú "Subir Foto Comida", "Subir Video Técnica".
    *   **Text Field:** "Escribe a Rabbit..."
    *   **Botón Micrófono:** Grabar audio.

## 3. User Interactions
*   **Subir Foto:** Abre selector nativo -> Muestra preview -> Enviar.
*   **Grabar Audio:**
    *   Hold-to-record o Tap-to-toggle.
    *   Animación de onda de sonido.
    *   Al soltar, envía automáticamente.

## 6.5 Interacción con Lógica (Contratos V0)
*   **Métodos Esperados:**
    *   `sendMessage(text)`
    *   `sendAudio(blob)`
    *   `sendMedia(file)`
*   **Streams:**
    *   `messageStream`: Lista de mensajes en tiempo real.
    *   `typingStatus`: Booleano (Rabbit escribiendo...).

## 9. Key Specifications & Relations
*   **Lógica Relacionada:** [Enlace a `logic_chat_orchestrator.md`](logic_chat_orchestrator.md)
