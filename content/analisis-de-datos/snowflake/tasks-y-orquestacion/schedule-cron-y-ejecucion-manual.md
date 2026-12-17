---
titulo: SCHEDULE, CRON y ejecución manual
orden: 20
busqueda:
  - SCHEDULE, CRON y ejecución manual
  - probar la tarea creada
plantilla: curso
---

## Explicación

SCHEDULE admite intervalos o CRON con zona horaria; EXECUTE TASK inicia una ejecución bajo demanda.

## Ejemplo [1] · Probar la tarea creada

```sql
EXECUTE TASK DEMO_TASK;
SELECT * FROM TABLE(INFORMATION_SCHEMA.TASK_HISTORY(TASK_NAME=>'DEMO_TASK',RESULT_LIMIT=>10));
```

### Resultado

Tras completar con éxito, historial SUCCEEDED y una fila nueva en DEMO_TASK_OUT.

## Para recordar

La ejecución es asíncrona; revisa historial antes de esperar resultados.

## Nota

Requiere la task de Definición y privilegios de ejecución.
