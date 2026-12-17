---
titulo: Serverless, errores y limpieza
orden: 50
busqueda:
  - Serverless, errores y limpieza
  - detener una tarea de prueba
plantilla: curso
---

## Explicación

Una task serverless usa cómputo administrado; las tasks también admiten configuraciones de reintento, timeout y suspensión tras fallos.

## Ejemplo [1] · Detener una tarea de prueba

```sql
ALTER TASK DEMO_TASK SUSPEND;
DROP TASK IF EXISTS DEMO_TASK;
```

### Resultado

Se detiene la programación y se elimina la task; no borra DEMO_TASK_OUT.

## Para recordar

Serverless no usa el presupuesto del warehouse como si fuera el mismo recurso.

## Nota

Para una task serverless omite WAREHOUSE al crearla y configura permisos/recursos según el caso; consulta historial antes de borrar.
