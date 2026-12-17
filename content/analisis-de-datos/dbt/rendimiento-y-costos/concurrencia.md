---
titulo: Concurrencia
orden: 60
busqueda:
  - Concurrencia
  - Comparar dos configuraciones
plantilla: curso
---

## Explicación

threads permite ejecutar nodos independientes simultáneamente; dependencias y límites del motor restringen la concurrencia.

## Ejemplo [1] · Comparar dos configuraciones

```bash
dbt build --threads 1
dbt build --threads 4
```

Más threads pueden aumentar contención o costo.

### Resultado

Mismos datos esperados; tiempos pueden variar, medir con run_results.json.

## Para recordar

Más threads pueden aumentar contención o costo.
