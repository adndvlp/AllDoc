---
titulo: cls con JSONDecoder
orden: 70
busqueda:
  - cls
  - custom decoder
plantilla: curso
---

## Explicación

El parámetro `cls` permite usar una subclase de `JSONDecoder` con una configuración propia.

## Ejemplo [1] · Crear un decodificador decimal

```python probar
from decimal import Decimal
class DecoderDinero(json.JSONDecoder):
    def __init__(self, **kwargs):
        kwargs.setdefault("parse_float", Decimal)
        super().__init__(**kwargs)
v = json.loads('12.50', cls=DecoderDinero)
print(type(v).__name__, v)
```

La subclase establece un tratamiento decimal predeterminado.

### Resultado

`Decimal 12.50`.

## Para recordar

Mantén los argumentos compatibles con la clase base.
