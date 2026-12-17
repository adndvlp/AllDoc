---
titulo: parse_float
orden: 20
busqueda:
  - parse_float
  - Decimal
  - decimales
plantilla: curso
---

## Explicación

`parse_float` recibe el texto de cada número JSON con parte decimal o exponente. Por defecto se utiliza `float`.

## Ejemplo [1] · Sumar importes sin aproximación binaria

```python probar
from decimal import Decimal
v = json.loads('[0.1, 0.2]', parse_float=Decimal)
print(sum(v))
```

Los valores son decimales desde el origen.

### Resultado

`0.3`.

## Para recordar

Usa `Decimal` cuando necesites aritmética decimal exacta.
