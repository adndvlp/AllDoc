---
titulo: Tasks y orquestación
orden: 10
busqueda:
  - Tasks y orquestación
  - Definición
  - crear una tarea manual de prueba
plantilla: curso
---

## Explicación

Una task ejecuta SQL o procedimientos con un horario, un disparador o dependencias de otras tasks.

## Ejemplo [1] · Crear una tarea manual de prueba

```sql
CREATE OR REPLACE TABLE DEMO_TASK_OUT(RUN_AT TIMESTAMP_LTZ);
CREATE OR REPLACE TASK DEMO_TASK WAREHOUSE=ALLDOC_WH AS INSERT INTO DEMO_TASK_OUT VALUES(CURRENT_TIMESTAMP());
SHOW TASKS LIKE 'DEMO_TASK';
```

### Resultado

Task registrada en estado suspendido, tabla vacía.

## Para recordar

Una task nueva se crea suspendida; actívala solo si quieres consumo programado.
