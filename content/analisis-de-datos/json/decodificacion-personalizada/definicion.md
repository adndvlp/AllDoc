---
titulo: Decodificación personalizada
orden: 10
busqueda:
  - hooks
  - parse_float
  - parser
plantilla: curso
---

## Explicación

Los parámetros del decodificador permiten cambiar cómo se interpretan los números y objetos JSON. Se utilizan cuando el contrato de datos requiere un tratamiento especial.

## Ejemplo [1] · Decodificar dinero como Decimal

```python probar
from decimal import Decimal
v = json.loads('120.50', parse_float=Decimal)
print(type(v).__name__, v)
```

El número se interpreta directamente como decimal.

### Resultado

`Decimal 120.50`.

## Para recordar

Los hooks actúan durante la deserialización, no después.
