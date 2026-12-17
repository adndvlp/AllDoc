---
titulo: Múltiples llamadas a dump()
orden: 50
busqueda:
  - Extra data
  - concatenar JSON
  - append
plantilla: curso
---

## Explicación

JSON no delimita automáticamente documentos consecutivos. Dos llamadas a `dump` en el mismo archivo pueden producir contenido que no representa un documento válido.

## Ejemplo [1] · Detectar dos documentos concatenados

```python probar
from io import StringIO
f = StringIO()
json.dump({"id": 1}, f)
json.dump({"id": 2}, f)
try:
    json.loads(f.getvalue())
except json.JSONDecodeError as e:
    print(e.msg)
```

Los objetos quedaron juntos sin un arreglo que los contenga.

### Resultado

`Extra data`.

## Para recordar

Un documento JSON normal contiene un valor raíz.
