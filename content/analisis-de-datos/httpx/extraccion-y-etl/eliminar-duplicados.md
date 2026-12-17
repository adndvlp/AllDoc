---
titulo: Eliminar duplicados
orden: 30
busqueda:
  - deduplicación
  - id
  - dict
  - idempotencia
plantilla: curso
---

## Explicación

Al combinar páginas o reintentos, identifica registros por una clave estable y aplica una regla de actualización.

## Ejemplo [1] · Unificar dos lotes superpuestos

```python probar
lote = PEDIDOS[:2] + PEDIDOS[1:]
unicos = {x["id"]: x for x in lote}
print(sorted(unicos))
```

No elimines registros distintos solo porque tengan el mismo importe.

### Resultado

`[1, 2, 3, 4]`.

## Para recordar

No elimines registros distintos solo porque tengan el mismo importe.
