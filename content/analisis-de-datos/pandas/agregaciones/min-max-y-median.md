---
titulo: min, max y median
orden: 40
busqueda:
  - min
  - max y median
  - resumir montos
  - pandas agregaciones
plantilla: curso
---

## Explicación

min y max devuelven extremos; median el valor central ordenado.

## Ejemplo [1] · Resumir montos

```python probar
pedidos['monto'].agg(['min','max','median'])
```

La mediana es menos sensible a extremos que la media.

### Resultado · Ver resultado en pandas 2.2.3

```text
min        50.0
max       300.0
median    150.0
```

## Para recordar

La mediana es menos sensible a extremos que la media.
