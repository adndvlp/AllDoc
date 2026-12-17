---
titulo: Scheduler y executor
orden: 20
busqueda:
  - Scheduler y executor
  - Arquitectura y componentes
  - Identificar el executor configurado
plantilla: curso
---

## Explicación

El scheduler identifica tareas elegibles; el executor determina cómo se despachan a procesos o workers.

## Ejemplo [1] · Identificar el executor configurado

```bash
airflow config get-value core executor
```

El resultado depende del entorno.

### Resultado

Nombre del executor efectivo.

## Para recordar

Una tarea scheduled no significa que esté running.
