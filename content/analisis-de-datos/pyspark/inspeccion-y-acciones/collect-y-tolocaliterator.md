---
titulo: collect y toLocalIterator
orden: 40
busqueda:
  - collect y toLocalIterator
  - recuperar una muestra controlada
  - inspeccion y acciones
plantilla: curso
---

## Explicación

`collect()` trae todas las filas al driver; `toLocalIterator()` permite consumirlas por particiones.

## Ejemplo [1] · Recuperar una muestra controlada

```python
print(orders.select("order_id").orderBy("order_id").limit(2).collect())
```

### Resultado

Dos Rows con IDs 101 y 102.

## Para recordar

Evita ambos para materializar grandes datos en memoria local.
