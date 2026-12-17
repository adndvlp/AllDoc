---
titulo: ensure_ascii
orden: 30
busqueda:
  - acentos
  - Unicode
  - escape
plantilla: curso
---

## Explicación

Con `ensure_ascii=True` (predeterminado) los caracteres no ASCII se escapan; con `False` se conservan visibles.

## Ejemplo [1] · Conservar acentos

```python probar
obj = {"ciudad": "México"}
print(json.dumps(obj))
print(json.dumps(obj, ensure_ascii=False))
```

Ambos textos decodifican al mismo valor.

### Resultado

`{"ciudad": "M\u00e9xico"}` y `{"ciudad": "México"}`.

## Para recordar

No confundir escapes JSON con la codificación del archivo.
