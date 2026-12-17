---
titulo: Threads, target y fail-fast
orden: 70
busqueda:
  - Threads, target y fail-fast
  - Ejecutar en desarrollo
plantilla: curso
---

## Explicación

threads controla paralelismo; target selecciona conexión; fail-fast detiene el trabajo al detectar un fallo.

## Ejemplo [1] · Ejecutar en desarrollo

```bash
dbt build --target dev --threads 2 --fail-fast
```

El DAG limita qué nodos pueden ejecutarse a la vez.

### Resultado

Se ejecutan hasta dos tareas elegibles simultáneamente; ante un error se intenta detener el resto.

## Para recordar

El DAG limita qué nodos pueden ejecutarse a la vez.
