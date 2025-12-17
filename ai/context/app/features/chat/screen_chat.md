# Chat Interface - Especificación de UI (Maqueta V0)

## 1. Propósito (Perspectiva de Usuario y UI)
*   **Objetivo del Usuario:** Conversar fluidamente con el entrenador "Rabbit" para recibir instrucciones de entrenamiento, feedback de técnica, consejos de nutrición o soporte emocional.
*   **Contribución de la UI:** Proporciona un entorno conversacional inmersivo, limpio y sin distracciones, capaz de manejar múltiples tipos de contenido (texto, cards de rutinas, imágenes) en un flujo unificado.
*   **Características Clave de UI:**
    *   **Burbujas de Mensaje Multimodales:** Soportan texto enriquecido (Markdown), imágenes subidas y "Action Cards" (mini widgets interactivos dentro del chat).
    *   **Barra de Entrada Sticky:** Área inferior siempre visible con acceso rápido a Teclado, Cámara y Micrófono.
    *   **Indicadores de Estado en Tiempo Real:** Feedback visual sutil pero claro de "Rabbit escribiendo...", "Escuchando...", "Procesando imagen".

## 2. Elementos Visuales y Layout
*   **Componentes Visuales Clave:**
    *   **Header de Sesión:**
        *   Descripción: Barra superior fija con identidad del agente y estado.
        *   Estilo: `bg-slate-950/80` (backdrop blur), borde inferior `border-slate-800`. Título: "Rabbit Trainer".
        *   Estados: Icono de estado (Verde: Online, Azul pulsante: Thinking).
    *   **Área de Mensajes (Scroll View):**
        *   Descripción: Contenedor principal de la conversación. Auto-scroll al recibir mensajes nuevos.
        *   Estilo: Fondo `bg-slate-950`. Padding lateral 16px.
    *   **Burbujas de Chat:**
        *   **Usuario:** Alineación derecha. Fondo Naranja (`bg-orange-600`), texto Blanco. Bordes redondeados (excepto esquina inferior derecha).
        *   **Agente:** Alineación izquierda. Fondo Slate (`bg-slate-800`), texto Gris Claro (`text-slate-100`). Bordes redondeados (excepto esquina superior izquierda).
    *   **Input Bar:**
        *   Descripción: Input de texto + Botones de acción (Cámara, Mic).
        *   Estilo: `bg-slate-950`, borde superior `border-slate-800`.
        *   Botones: Iconos `Lucide` (Camera, Mic, Send).

*   **Boceto de Layout/Wireframe:**
    ```
    +--------------------------------------+
    | [Avatar] Rabbit Trainer  (● Online)  | Header Sticky
    +--------------------------------------+
    |                                      |
    | [Rabbit]: Hola Juan, ¿listo?         |
    |                                      |
    |                [User]: Sí, dale      | Body: Message List
    |                                      | (Scrollable)
    | [Rabbit]: Aquí está tu plan:         |
    | +--------------------------+         |
    | | CARD: Rutina de Pecho    |         |
    | | [Ver Detalles]           |         |
    | +--------------------------+         |
    |                                      |
    +--------------------------------------+
    | [Cam] [ Input Texto...   ] [Mic/Send]| Footer Sticky
    +--------------------------------------+
    ```

## 3. Animaciones y Transiciones
*   **Entrada de Mensaje:** Slide in suave desde abajo + Fade in (`animate-in slide-in-from-bottom-2`).
*   **Thinking Indicator:** Tres puntos rebotando (Bounce animation) dentro de una burbuja gris.
*   **Action Cards:** Hover effect sutil (borde naranja brillante) para invitar al click.

## 4. Interacciones de Usuario y Navegación
*   **Enviar Texto:**
    *   Acción: Enter o Click en botón "Enviar".
    *   Feedback: Input se limpia, burbuja de usuario aparece, indicador "Thinking" aparece.
    *   Navegación: N/A (permanece en chat).
*   **Subir Imagen:**
    *   Acción: Click en icono Cámara.
    *   Feedback: Abre selector de archivos nativo. Al seleccionar, muestra miniatura en el input antes de enviar.
*   **Click en Card de Rutina:**
    *   Acción: Tap en botón "Ver Detalles" dentro de una card.
    *   Navegación: Abre Modal o navega a `/routines/[id]`.

## 5. Estados de Pantalla
*   **Estado Default:** Historial de conversación cargado.
*   **Estado Empty:** Mensaje de bienvenida predefinido ("¡Hola! Soy Rabbit. ¿En qué te ayudo hoy?").
*   **Estado Thinking:** Usuario no puede enviar otro mensaje mientras el agente procesa (Input disabled o spinner visible).

## 6.5 Interacción con Lógica (Contratos para Simulación V0)
*   **Funciones Lógicas Esperadas:**
    *   `sendMessage(content: string, type: 'text'|'image'|'audio')`: Promise<void>.
        *   *Simulación:* Agrega mensaje a store local, espera 1.5s, agrega respuesta mock.
    *   `loadHistory()`: Promise<Message[]>.
        *   *Simulación:* Retorna array estático de prueba.
*   **Modelos de Datos:**
    *   `Message`: `{ id, role, content, type, metadata, timestamp }`.
    *   `AgentStatus`: `'idle' | 'thinking' | 'typing'`.

## 7. Referencias de Estilo
*   **Colores:** `bg-slate-950` (Fondo), `bg-orange-600` (User Primary).
*   **Tipografía:** `text-sm` para mensajes, `text-xs` para timestamps.

## 8. Checklist de Implementación
| Status      | Tarea                                                                  |
|-------------|------------------------------------------------------------------------|
| 🟢 Listo    | Implementar Header y Layout Base.                                      |
| 🟢 Listo    | Crear componente `MessageBubble` (variantes User/Agent).               |
| 🟢 Listo    | Implementar `ChatInput` con estados (vacío/escribiendo).               |
| 🟢 Listo    | Integrar `useChatStore` (Zustand) para manejo de estado local.         |
| 🔴 Pendiente| Agregar soporte visual para imágenes subidas (Preview en burbuja).     |
| 🔴 Pendiente| Implementar animación de "Thinking Dots".                              |
| 🟢 Listo    | Implementar "Routine Card" widget dentro del chat.                     |

## 9. Especificaciones y Relaciones Clave
*   **Especificación Lógica V1:** [logic_chat.md](./logic_chat.md)
