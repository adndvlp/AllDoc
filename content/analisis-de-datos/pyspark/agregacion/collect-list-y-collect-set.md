---
titulo: collect_list y collect_set
orden: 50
busqueda:
  - collect_list y collect_set
  - listar estados distintos
  - agregacion
plantilla: curso
---

## Explicación

`collect_list` crea un array con los valores de un grupo; `collect_set` elimina repetidos.

## Ejemplo [1] · Listar estados distintos

```python
orders.agg(F.sort_array(F.collect_set("status")).alias("statuses")).show(truncate=False)
```

### Resultado

[cancelled, completed].

## Para recordar

El orden tras un shuffle no está garantizado; usa sort_array si importa.
