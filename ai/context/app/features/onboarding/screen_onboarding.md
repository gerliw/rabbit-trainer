# Onboarding - UI Specification (V0 Maquette)

## 1. Propósito
*   **User Goal:** Configurar su perfil de atleta para que Rabbit pueda personalizar la experiencia desde el minuto 1.
*   **Key UI Features:** Formulario tipo "Wizard" (paso a paso), barras de progreso, selectores grandes y fáciles de tocar.

## 2. Visual Elements & Layout
*(Referencia a `../../styleguide.md`)*

### Estructura General (Wizard)
*   **Header:** Botón "Atrás", Barra de Progreso (ej. Paso 2 de 4).
*   **Body:** Título grande de la pregunta, Contenido del formulario.
*   **Footer:** Botón "Continuar" (deshabilitado si no hay input válido).

### Paso 1: El Objetivo (Single Choice)
*   **Título:** "¿Cuál es tu meta principal hoy?"
*   **Opciones (Tarjetas grandes con icono):**
    *   [🔥] Perder Grasa.
    *   [💪] Ganar Músculo.
    *   [🏃] Mejorar Resistencia.
    *   [🧘] Salud General / Mantenimiento.

### Paso 2: Datos Biométricos (Inputs Numéricos)
*   **Título:** "Vamos a calibrar la máquina."
*   **Campos:**
    *   **Género:** (Botones M/F/Otro).
    *   **Edad:** (Input Number).
    *   **Peso Actual (kg):** (Input Number).
    *   **Altura (cm):** (Input Number).

### Paso 3: Experiencia y Equipamiento (Multi Choice)
*   **Título:** "¿Cuál es tu nivel y dónde entrenas?"
*   **Nivel:** (Slider: Principiante -> Intermedio -> Avanzado).
*   **Lugar:** (Casa / Gimnasio / Parque).
*   **Equipo:** (Select Tags: Mancuernas, Barra, Peso Corporal, Máquinas...).

### Paso 4: Limitaciones (Text Area Opcional)
*   **Título:** "¿Alguna lesión o dolor que deba saber?"
*   **Input:** Text Area grande ("Tengo una molestia en la rodilla derecha...").
*   **Chips Rápidos:** [Nada, estoy al 100%] [Dolor de Espalda] [Rodilla].

## 3. User Interactions
*   **Validación:** El botón "Continuar" solo se activa si los campos requeridos están llenos.
*   **Finalización:** Al terminar el Paso 4, el botón dice "Conocer a Rabbit" -> Navega a `/dashboard`.

## 6.5 Interacción con Lógica (Contratos V0)
*   **Métodos Esperados:**
    *   `submitOnboardingData(data: OnboardingProfile)`
*   **Datos de Salida:**
    ```json
    {
      "goal": "fat_loss",
      "gender": "M",
      "age": 30,
      "weight": 80,
      "height": 180,
      "level": "intermediate",
      "equipment": ["dumbbell", "bodyweight"],
      "injuries": "Dolor lumbar ocasional"
    }
    ```

## 9. Key Specifications & Relations
*   **Lógica Relacionada:** [Enlace a `logic_onboarding.md`](logic_onboarding.md)
