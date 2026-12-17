---
titulo: is_incremental() y this
orden: 20
busqueda:
  - is_incremental() y this
  - Probar primera carga y actualización
plantilla: curso
---

## Explicación

is_incremental es verdadero si existe una tabla para el modelo incremental y no se solicita full-refresh.

## Ejemplo [1] · Probar primera carga y actualización

```bash
dbt run --select inc_orders --full-refresh
dbt run --select inc_orders
```

El SQL debe ser válido con ambas ramas.

### Resultado

Primero carga cinco filas; segundo aplica filtro del ejemplo y actualiza la fila de mayor timestamp sin duplicarla.

## Para recordar

El SQL debe ser válido con ambas ramas.
