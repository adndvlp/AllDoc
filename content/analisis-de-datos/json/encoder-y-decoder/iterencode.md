---
titulo: iterencode()
orden: 40
busqueda:
  - streaming
  - fragmentos
  - iterencode
plantilla: curso
---

## Explicación

`JSONEncoder.iterencode(obj)` genera fragmentos de texto para escribir o transmitir el documento progresivamente. Los fragmentos no son registros independientes.

## Ejemplo [1] · Unir fragmentos

```python probar
encoder = json.JSONEncoder()
fragmentos = encoder.iterencode(resumen)
s = "".join(fragmentos)
print(json.loads(s) == resumen)
```

Los fragmentos concatenados forman un documento.

### Resultado

`True`.

## Para recordar

Reduce la necesidad de construir una única cadena grande, pero el objeto fuente sigue en memoria.
