---
titulo: JSON Lines y documentos grandes
orden: 10
busqueda:
  - jsonl
  - ndjson
  - archivos grandes
plantilla: curso
---

## Explicación

JSON Lines (JSONL) almacena un valor JSON válido por línea, normalmente un registro. Permite procesar archivos sin cargar todos los registros a la vez.

## Ejemplo [1] · Leer la primera línea

```python probar
with open(ruta_jsonl, encoding="utf-8") as f:
    print(json.loads(next(f)))
```

La primera línea es un documento independiente.

### Resultado

`{'id': 101, 'monto': 120.5}`.

## Para recordar

No es un arreglo JSON normal; cada línea se interpreta por separado.
