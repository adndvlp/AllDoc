---
titulo: Agrupar registros
orden: 90
busqueda:
  - agrupar por producto
  - defaultdict
  - group by
plantilla: curso
---

## Explicación

Un diccionario o defaultdict acumula métricas por categoría.

## Ejemplo [1] · Sumar importes por producto

```python probar
from collections import defaultdict
totales = defaultdict(int)
for r in ws.iter_rows(min_row=2,values_only=True):
    totales[r[1]] += r[3]*r[4]
print(dict(totales))
```

### Resultado

{'Laptop': 2400, 'Mouse': 140, 'Teclado': 150}.

## Para recordar

Usa como clave el campo por el que quieres resumir.
