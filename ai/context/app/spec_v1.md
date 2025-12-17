# Documento de Diseño Integral: Rabbit Trainer AI

## 1. Definición del Producto y Visión

### 1.1. Visión General
Rabbit Trainer es un ecosistema de entrenamiento y bienestar basado en Inteligencia Artificial Generativa. A diferencia de las apps de fitness tradicionales estáticas, Rabbit actúa como un entrenador personal proactivo y conversacional que acompaña al usuario 24/7.

Su propuesta de valor reside en la hiper-personalización: entiende el contexto del usuario, analiza su técnica mediante visión artificial, ajusta la nutrición dinámicamente y ofrece soporte motivacional en tiempo real.

### 1.2. Objetivos del Proyecto
*   **Democratizar el entrenamiento de élite:** Ofrecer corrección técnica y planificación experta a bajo costo.
*   **Eliminar la fricción de registro:** Usar chat natural y voz para registrar comidas y ejercicios en lugar de formularios tediosos.
*   **Seguridad ante todo:** Garantizar que las recomendaciones sean biomecánicamente seguras y los datos privados estén blindados.

## 2. Alcance Funcional (MVP y Módulos)

### 2.1. El Entrenador Rabbit (Core)
El corazón de la app es una interfaz de chat (texto y voz) donde reside la personalidad del entrenador "Rabbit".
*   **Personalidad:** Motivador, firme, basado en ciencia, pero con un toque humano y empático.
*   **Capacidades:**
    *   Generación de rutinas adaptativas (se ajustan si el usuario dice "hoy me duele la rodilla").
    *   Cálculo de macros y sugerencias de recetas basadas en la nevera del usuario.
    *   Soporte emocional para momentos de baja motivación.

### 2.2. Dashboard Inteligente y Motivacional (Actualizado)
El dashboard es la "Home" del usuario. Su función es anclar al usuario en el presente (su plan actual) y motivarlo con su pasado (sus logros).
*   **Enfoque en la "Última Versión Activa":**
    *   El sistema consulta siempre la tabla `routines` para obtener el `current_active_version_id`.
    *   Nunca muestra rutinas viejas o descartadas por defecto.
*   **Métricas de Progreso y Gamificación:**
    *   Visualización de Impacto: "Esta semana levantaste el equivalente a un auto pequeño".
    *   Racha de Consistencia.
    *   Muro de PRs (Personal Records).
*   **Saludo Personalizado Contextual:** Ejemplo: "¡Buenos días, Juan! Hoy toca la 'Rutina Fase 2 - Hipertrofia'."

### 2.3. Interacción Multimodal
*   **Voz (Audio):** El usuario puede hablarle al entrenador mientras corre o entrena sin tocar el móvil. Rabbit responde con voz sintetizada.
*   **Visión (Foto/Video):**
    *   **Nutrición:** Foto al plato de comida -> Rabbit estima calorías y macros.
    *   **Técnica:** Video haciendo sentadillas -> Rabbit analiza la postura y corrige errores.

### 2.4. Experiencia de Entrenamiento en Vivo
*   **Registro de Carga y Feedback (Set-by-Set):** Rabbit pregunta proactivamente: "¿Con qué peso hiciste las sentadillas?".
*   **Input de Sensación:** El usuario registra RPE (1-10) y feedback cualitativo.
*   **Navegación Dinámica:** Al finalizar un bloque, Rabbit consulta cómo seguir.
*   **Módulo "Extra Mile":** Si el usuario tiene energía, Rabbit ofrece bloques extra.

### 2.5. Dinámica Conversacional y Memoria Activa
*   **Flujos Fluidos y "Context Switching":** El usuario puede cambiar de tema libremente.
*   **Base de Conocimiento Viva (Memoria):** Todo Chat es Memoria. Rabbit guarda preferencias y dolores a largo plazo.
*   **Historial y Buscador Integrado:**
    *   Buscador Semántico para que el usuario pregunte sobre su pasado (ej. "¿Cuánto levanté en pecho el mes pasado?").

### 2.6. Inventario de Equipamiento Inteligente
*   **Escaneo de Gimnasio:** El usuario sube fotos de su gimnasio y Rabbit identifica el equipo.
*   **Registro Automático:** Items guardados en `user_equipment`.
*   **Generación Restringida:** Las rutinas solo usan el equipo disponible.

### 2.7. Catálogo Completo de Interacciones (Command Center)
*   **A. Control de Sesión (En Vivo):** Iniciar rutina, saltar ejercicios, ajustar carga, extender sesión.
*   **B. Gestión y Edición de Rutinas:** Crear rutinas, redefinir/versionar por lesiones o preferencias, análisis de volumen.
*   **C. Inteligencia de Datos y Métricas:** Consultar historial, ver progreso (1RM), insights de estancamiento.
*   **D. Configuración de Entorno y Perfil:** Actualizar inventario, bio-update (peso, lesiones), cambio de objetivos.
*   **E. Soporte Técnico y Educativo:** Corrección de técnica con video, explicaciones científicas.

## 3. Especificación Técnica y Arquitectura (Stack Supabase)

### 3.1. Arquitectura Serverless
*   **Cliente:** React (Web) / React Native (Móvil).
*   **Backend (Supabase):** Auth, PostgreSQL, pgvector (Embeddings), Storage (buckets privados por usuario).
*   **Lógica del Agente:** Supabase Edge Functions como intermediario con Gemini.

### 3.2. Flujo de Datos del Agente (Agent Loop)
1.  Frontend invoca Edge Function `chat-with-rabbit`.
2.  **Recuperación de Contexto (RAG):** Consulta pgvector y tablas SQL.
3.  **Llamada a Gemini:** Prompt enriquecido.
4.  **Tool Use:** Modelo decide ejecutar acciones (ej. `log_set`, `create_routine_version`).
5.  **Respuesta:** Guarda en `chat_history` y devuelve al cliente.

### 3.3. Arquitectura de Memoria Profunda
*   **Memoria Inmediata:** Últimos 10-15 mensajes.
*   **Memoria Episódica (RAG):** Hechos relevantes vectorizados.
*   **Memoria Procedural:** Datos estructurados (SQL).

### 3.4. Arquitectura Agéntica y Herramientas (Tools)
*   **A. Gestión de Usuario:** `get_user_profile`, `update_user_metric`, `manage_equipment`.
*   **B. Rutinas:** `create_routine`, `get_routine_history`, `create_routine_version`, `set_active_routine`.
*   **C. Entrenamiento:** `get_current_workout_plan`, `log_exercise_set`, `extend_session`.
*   **D. Memoria:** `search_knowledge_base`, `store_memory`.
*   **E. Nutrición:** `log_meal`, `get_macro_status`.

## 5. Seguridad, Privacidad y Compliance

### 5.1. Aislamiento de Datos (RLS)
*   Política de Cero Confianza.
*   Todas las tablas con RLS activado (`auth.uid() = user_id`).

### 5.2. Seguridad en Archivos
*   **Buckets Privados:** `chat-media`, `videos`.
*   **Organización:** `/{bucket}/{user_id}/{filename}`.
*   **Acceso Efímero:** Signed URLs temporales.

### 5.3. Seguridad en Edge Functions
*   Validación estricta de JWT.
*   Sanitización de Prompts contra inyecciones.

### 5.4. Protección PII
*   Minimización de datos y logs limpios.

## 6. System Prompt Base
(Definido en el documento original: Rol de Rabbit, Capacidades, Reglas Críticas).

## 7. Estructura de Base de Datos
Tablas: `users`, `user_equipment`, `routines`, `routine_versions`, `chat_history`, `memories`, `workouts`, `workout_sets`, `daily_insights`.

## 8. Roadmap Técnico MVP
1.  Configuración Supabase.
2.  Frontend & Auth.
3.  Integración Agéntica (Edge Functions).
4.  Chat Multimodal.
5.  Gestión de Rutinas (Versionado).
6.  Flujo de Entrenamiento Activo.
