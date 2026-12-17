---
titulo: Crear una conexión
orden: 20
busqueda:
  - Crear una conexión
  - Hooks, Connections y secretos
  - Configurar PostgreSQL de laboratorio
plantilla: curso
---

## Explicación

Las conexiones se pueden registrar en la UI, CLI, variables de entorno o backends de secretos.

## Ejemplo [1] · Configurar PostgreSQL de laboratorio

1. En Admin → Connections, añade ventas_pg.
2. Tipo Postgres, host y puerto de tu instancia, base, usuario y contraseña de prueba.
3. Guarda y ejecuta la consulta de prueba del grupo Operators.

La forma exacta de la UI depende del auth manager.

### Resultado

La tarea conecta si la red y los permisos son correctos.

## Para recordar

No guardes credenciales reales en los archivos DAG.

## Nota

Requiere PostgreSQL y provider postgres.
