---
titulo: Task Graphs y dependencias
orden: 40
busqueda:
  - Task Graphs y dependencias
  - encadenar carga y control
plantilla: curso
---

## Explicación

AFTER define dependencias en un grafo de tasks; una raíz coordina la ejecución de sus descendientes.

## Ejemplo [1] · Encadenar carga y control

```sql
CREATE OR REPLACE TASK DEMO_ROOT WAREHOUSE=ALLDOC_WH AS SELECT 1;
CREATE OR REPLACE TASK DEMO_CHILD WAREHOUSE=ALLDOC_WH AFTER DEMO_ROOT AS SELECT 2;
SHOW TASKS;
```

### Resultado

Dos tasks suspendidas, con DEMO_CHILD dependiente de DEMO_ROOT.

## Para recordar

Las dependencias evitan transformar antes de cargar; habilita hijos antes de la raíz.
