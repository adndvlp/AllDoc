---
titulo: Detectar duplicados
orden: 30
busqueda:
  - duplicados
  - Counter
  - clave de negocio
plantilla: curso
---

## Explicación

Cuenta repeticiones de una clave con Counter o registra claves vistas con un set.

## Ejemplo [1] · Encontrar un identificador repetido

```python probar
from collections import Counter
ws.append([101,'Laptop','Norte',2,800,date(2026,8,1),'Completado'])
conteo = Counter(r[0] for r in ws.iter_rows(min_row=2,values_only=True))
print([k for k,n in conteo.items() if n>1])
```

### Resultado

[101].

## Para recordar

Un producto repetido no implica una venta duplicada; define qué campo identifica el registro.
