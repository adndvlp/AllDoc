---
titulo: cls con JSONEncoder
orden: 60
busqueda:
  - cls
  - custom encoder
  - herencia
plantilla: curso
---

## Explicación

El parámetro `cls` permite usar una subclase de `JSONEncoder` que personalice `default`.

## Ejemplo [1] · Serializar fechas automáticamente

```python probar
from datetime import date
class EncoderFecha(json.JSONEncoder):
    def default(self, obj):
        if isinstance(obj, date):
            return obj.isoformat()
        return super().default(obj)
print(json.dumps({"fecha": date(2026, 9, 14)}, cls=EncoderFecha))
```

La clase define la conversión de fechas.

### Resultado

`{"fecha": "2026-09-14"}`.

## Para recordar

Llama a `super().default(obj)` si no reconoces el tipo.
