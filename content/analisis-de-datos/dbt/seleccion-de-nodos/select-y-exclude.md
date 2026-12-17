---
titulo: --select y --exclude
orden: 20
busqueda:
  - --select y --exclude
  - Construir marts salvo un reporte
plantilla: curso
---

## Explicación

select incluye recursos; exclude elimina coincidencias del conjunto elegido.

## Ejemplo [1] · Construir marts salvo un reporte

```bash
dbt run --select path:models/marts --exclude customer_revenue
```

Excluir un padre no garantiza que el modelo hijo tenga datos actualizados.

### Resultado

Construye fct_orders y dim_customers; asume upstream existentes.

## Para recordar

Excluir un padre no garantiza que el modelo hijo tenga datos actualizados.
