---
titulo: Formato JSON
orden: 10
busqueda:
  - qué es JSON
  - import json
  - datos semiestructurados
plantilla: curso
---

## Explicación

JSON es un formato textual para intercambiar datos estructurados. El módulo `json` convierte ese texto en objetos Python y viceversa.

## Ejemplo [1] · Distinguir texto de diccionario

```python probar
import json
valor = '{"id": 101}'
print(type(valor).__name__, type(json.loads(valor)).__name__)
```

`loads` interpreta el texto.

### Resultado

`str dict`.

## Para recordar

JSON es texto; un `dict` es un objeto Python.
