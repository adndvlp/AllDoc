---
titulo: Condiciones, For each y compute de jobs
orden: 60
busqueda:
  - if else
  - for each
  - job compute
  - serverless
  - task values
plantilla: curso
---

## Explicación

Las tareas If/else y For each expresan control de flujo; job compute o serverless ejecutan las tareas según su compatibilidad.

## Ejemplo [1] · Saltar una exportación vacía

1. En una tarea calcula n_orders como task value.
2. Configura If/else para comparar ese valor con 0.
3. Conecta la exportación solo a la rama verdadera.

### Resultado

Con n_orders=8 se ejecuta la exportación; con 0 se omite.

## Para recordar

El control de flujo del job no sustituye las reglas de datos dentro de Spark.
