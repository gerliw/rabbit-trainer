# Settings & Context Logic - Especificación Lógica (V1)

## 1. Overview
*   **Propósito:** Proveer API para leer y modificar los datos maestros que constituyen el "Contexto" del usuario (Perfil, Equipo, Memorias Vectoriales).
*   **UI Relacionada:** [screen_settings.md](./screen_settings.md)

## 2. Data Models (Supabase)

### 2.1. Tablas Afectadas
*   `users`: Update de columnas `weight`, `height`, `age`.
*   `user_equipment`: CRUD (Create, Read, Delete).
*   `memories`: Read & Delete (Soft delete o hard delete).

## 3. Algoritmos y Flujos

### 3.1. Equipment Management
*   **Add Item:**
    *   Input: `item_name`.
    *   Validation: Verificar si ya existe.
    *   Action: `INSERT INTO user_equipment (user_id, item_name)`.
    *   Side Effect: Notificar al Agente (siguiente prompt tendrá nuevo equipo).
*   **Remove Item:**
    *   Action: `DELETE FROM user_equipment WHERE id = ?`.

### 3.2. Memory Management (The Brain Surgeon)
*   **List Memories:**
    *   Query `memories` order by `created_at DESC` limit 50.
*   **Delete Memory:**
    *   Input: `memory_id`.
    *   Action: `DELETE FROM memories WHERE id = ?`.
    *   **Importante:** Esto elimina el embedding de pgvector, por lo que el agente efectivamente "olvida" el dato.

## 4. Edge Functions
*   **`sync-equipment-embeddings` (Opcional):**
    *   Si el catálogo de equipo es muy complejo, se podría vectorizar para búsqueda semántica ("Tengo algo pesado" -> busca mancuernas), pero para MVP basta con lista de strings.

## 5. Manejo de Errores
*   **Optimistic UI:** Al borrar una memoria, eliminarla de la UI instantáneamente. Si falla la API, revertir y mostrar Toast de error.

## 6. Diagrama de Relación
```mermaid
graph LR
    SettingsUI -->|CRUD| UserProfile
    SettingsUI -->|CRUD| EquipmentList
    SettingsUI -->|Read/Delete| VectorStore(Memories)
    VectorStore -.->|RAG| ChatAgent
```
