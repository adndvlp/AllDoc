---
titulo: Secrets Backends
orden: 50
busqueda:
  - Secrets Backends
  - Hooks, Connections y secretos
  - Migrar una conexión a un gestor de secretos
plantilla: curso
---

## Explicación

Resuelven conexiones y variables desde un sistema externo, como Vault o un servicio de secretos cloud.

## Ejemplo [1] · Migrar una conexión a un gestor de secretos

1. Instala el provider del gestor.
2. Configura [secrets] backend y backend_kwargs según su documentación.
3. Registra ventas_pg bajo la ruta definida por el backend.
4. Ejecuta SELECT 42 mediante PostgresHook.

Valida los permisos y la precedencia de resolución en el entorno.

### Resultado

La tarea funciona sin una contraseña escrita en el DAG.

## Para recordar

El DAG conserva el conn_id aunque cambie el lugar donde vive el secreto.

## Nota

Requiere un gestor de secretos real.
