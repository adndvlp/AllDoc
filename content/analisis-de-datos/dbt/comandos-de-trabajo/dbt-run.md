---
titulo: dbt run
orden: 30
busqueda:
  - dbt run
  - Construir el mart y sus padres
plantilla: curso
---

## Explicación

Construye solo modelos seleccionados.

## Ejemplo [1] · Construir el mart y sus padres

```bash
dbt run --select +customer_revenue
```

No carga seeds ni ejecuta tests por sí mismo.

### Resultado

Se reconstruyen modelos ascendentes y customer_revenue; fuentes se leen, no se cargan.

## Para recordar

No carga seeds ni ejecuta tests por sí mismo.
