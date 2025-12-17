# Settings & Command Center - Especificación de UI (Maqueta V0)

## 1. Propósito (Perspectiva de Usuario y UI)
*   **Objetivo del Usuario:** Gestionar "lo que Rabbit sabe de mí". Esto incluye editar el inventario de equipo, actualizar datos biométricos, y ver/borrar "memorias" que el agente ha guardado.
*   **Contribución de la UI:** Otorga control y transparencia al usuario sobre la IA, aumentando la confianza. Es el panel de control del "Cerebro" del agente.
*   **Características Clave de UI:**
    *   **Equipment Manager:** Lista visual de items con opción de Añadir/Quitar.
    *   **Memory Inspector:** Lista de "hechos" que la IA ha guardado (ej. "Usuario odia el brócoli"). Botón para olvidar.
    *   **Profile Editor:** Formularios estándar para Peso, Altura, Objetivos.

## 2. Elementos Visuales y Layout
*   **Componentes Visuales Clave:**
    *   **Settings Menu (List):**
        *   Categorías: "Perfil Físico", "Equipamiento", "Cerebro & Memoria", "Suscripción".
        *   Estilo: Lista con iconos a la izquierda y flecha chevron a la derecha.
    *   **Equipment Grid:**
        *   Cards pequeñas con icono de equipo (Pesa, Barra).
        *   Botón flotante "Agregar Equipo" (Abre cámara o buscador).
    *   **Memory List:**
        *   Items de texto con fecha.
        *   Acción: Swipe to delete (Borrar recuerdo).

*   **Boceto de Layout/Wireframe:**
    ```
    +--------------------------------------+
    | [< Back]  Configuración              | AppBar
    +--------------------------------------+
    | [Avatar] Juan Perez                  | Profile Header
    | Plan Pro Athlete                     |
    +--------------------------------------+
    | GENERAL                              | Section Header
    | [Icon] Datos Físicos             [>] |
    | [Icon] Objetivos                 [>] |
    |                                      |
    | CONTEXTO DE IA                       | Section Header
    | [Icon] Mi Equipamiento (12)      [>] | -> Va a Equipment Screen
    | [Icon] Memoria de Rabbit         [>] | -> Va a Memory Screen
    |                                      |
    | [      CERRAR SESIÓN (Rojo)      ]   |
    +--------------------------------------+
    ```

## 3. Animaciones y Transiciones
*   **Navigation:** Slide Left al entrar a una sub-pantalla (ej. Equipamiento).
*   **Delete Memory:** Animación de colapso (Fade out + Height 0) al borrar un item de memoria.

## 4. Interacciones de Usuario y Navegación
*   **Editar Equipo:**
    *   Navegación: Settings -> Mi Equipamiento.
    *   Interacción: Click en "Agregar" -> Abre Modal con buscador -> Seleccionar item -> "Guardar".
*   **Borrar Memoria:**
    *   Navegación: Settings -> Memoria.
    *   Interacción: Click en icono "Papelera" junto a un dato -> Confirmar -> Item desaparece.

## 5. Estados de Pantalla
*   **Loading:** Skeletons en las listas.
*   **Empty Inventory:** "No tienes equipo registrado. Rabbit asumirá peso corporal."

## 6.5 Interacción con Lógica (Contratos para Simulación V0)
*   **Funciones Lógicas Esperadas:**
    *   `getEquipment()`: Promise<string[]>.
    *   `getMemories()`: Promise<{id, content, date}[]>.
    *   `deleteMemory(id)`: Promise<void>.
*   **Modelos de Datos:**
    *   `MemoryItem`: `{ id, content, created_at }`.

## 7. Referencias de Estilo
*   **Iconos:** Lucide `Brain`, `Dumbbell`, `User`, `LogOut`.
*   **Listas:** Items con `border-b border-slate-800`.

## 8. Checklist de Implementación
| Status      | Tarea                                                                  |
|-------------|------------------------------------------------------------------------|
| ⬜ Pendiente | Implementar Menu Principal de Settings.                                |
| ⬜ Pendiente | Sub-pantalla `EquipmentManager`.                                       |
| ⬜ Pendiente | Sub-pantalla `MemoryInspector` (Crucial para debugging de IA).         |

## 9. Especificaciones y Relaciones Clave
*   **Especificación Lógica V1:** [logic_settings.md](./logic_settings.md)
