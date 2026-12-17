---
titulo: ffill y bfill
orden: 60
busqueda:
  - ffill y bfill
  - rellenar un hueco de ventas
  - pandas valores nulos
plantilla: curso
---

## Explicación

Propagan la observación válida anterior o posterior en el orden actual.

## Ejemplo [1] · Rellenar un hueco de ventas

```python probar
serie.ffill(), serie.bfill()
```

Ordena temporalmente antes de propagar.

### Resultado · Ver resultado en pandas 2.2.3

```text
1)
a    100.0
b    100.0
c    200.0
d    300.0

2)
a    100.0
b    200.0
c    200.0
d    300.0
```

## Para recordar

Ordena temporalmente antes de propagar.
