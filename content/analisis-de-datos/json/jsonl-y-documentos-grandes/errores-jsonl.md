---
titulo: Errores por registro
orden: 50
busqueda:
  - JSONL inválido
  - enumerate
  - registros defectuosos
plantilla: curso
---

## Explicación

Puedes identificar la línea que falla y decidir si detener el procesamiento o registrar el error.

## Ejemplo [1] · Identificar líneas inválidas

```python probar
from io import StringIO
f = StringIO('{"id":1}\nno-json\n{"id":3}\n')
for numero, linea in enumerate(f, start=1):
    try:
        print(json.loads(linea)["id"])
    except json.JSONDecodeError:
        print(f"Error en línea {numero}")
```

Los registros válidos se procesan y el error se reporta.

### Resultado

`1`, `Error en línea 2`, `3`.

## Para recordar

No omitas errores silenciosamente.
