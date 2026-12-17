---
titulo: isEmpty y sameSemantics
orden: 60
busqueda:
  - isEmpty y sameSemantics
  - comprobar un filtro vacío
  - inspeccion y acciones
plantilla: curso
---

## Explicación

`isEmpty()` comprueba si hay filas; `sameSemantics()` compara planes lógicos de DataFrames, no garantiza equivalencia de todos los resultados posibles.

## Ejemplo [1] · Comprobar un filtro vacío

```python
print(orders.filter(F.col("amount") < 0).isEmpty())
print(orders.sameSemantics(orders))
```

### Resultado

True, True.

## Para recordar

Para comparar datos, usa pruebas o diferencias entre filas.
