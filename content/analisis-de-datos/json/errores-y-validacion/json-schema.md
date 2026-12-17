---
titulo: JSON Schema
orden: 100
busqueda:
  - schema
  - required
  - properties
  - validate
plantilla: curso
---

## Explicación

JSON Schema describe requisitos de estructura y tipos; la biblioteca externa `jsonschema` puede comprobarlos.

## Ejemplo [1] · Validar monto y clave obligatoria

```python
from jsonschema import validate, ValidationError
esquema = {"type": "object", "required": ["monto"],
           "properties": {"monto": {"type": "number"}}}
for dato in ({"monto": 80}, {"monto": "80"}, {}):
    try:
        validate(dato, esquema)
        print("Válido")
    except ValidationError:
        print("Inválido")
```

La segunda entrada tiene un tipo incorrecto y la tercera carece del campo. Requiere jsonschema en tu entorno de Python.

### Resultado

`Válido`, `Inválido`, `Inválido`.

## Para recordar

Un esquema valida datos ya deserializados; no sustituye al parser.

## Nota

Requiere `pip install jsonschema`.
