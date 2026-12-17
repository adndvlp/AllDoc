---
titulo: parse_int
orden: 30
busqueda:
  - parse_int
  - enteros
plantilla: curso
---

## Explicación

`parse_int` recibe el texto de cada número entero JSON. Por defecto se utiliza `int`.

## Ejemplo [1] · Convertir enteros en Decimal

```python probar
from decimal import Decimal
v = json.loads('{"id": 101, "monto": 80}', parse_int=Decimal)
print(type(v["id"]).__name__)
```

El identificador también cambia de tipo; úsalo solo si lo deseas.

### Resultado

`Decimal`.

## Para recordar

No afecta a números decimales ni a booleanos.
