---
titulo: dbt show
orden: 100
busqueda:
  - dbt show
  - Previsualizar pedidos
plantilla: curso
---

## Explicación

Ejecuta una consulta de vista previa sin materializar el modelo seleccionado.

## Ejemplo [1] · Previsualizar pedidos

```bash
dbt show --select fct_orders --limit 2
```

Los upstream persistidos deben existir.

### Resultado

Dos filas de cuatro; sin ORDER BY no se garantiza cuáles.

## Para recordar

Los upstream persistidos deben existir.
