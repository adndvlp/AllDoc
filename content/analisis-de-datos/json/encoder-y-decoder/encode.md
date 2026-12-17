---
titulo: encode()
orden: 20
busqueda:
  - encode
  - JSONEncoder
plantilla: curso
---

## Explicación

`JSONEncoder.encode(obj)` devuelve el documento JSON como `str`, aplicando las opciones del codificador.

## Ejemplo [1] · Codificar un monto

```python probar
encoder = json.JSONEncoder(separators=(",", ":"))
print(encoder.encode({"monto": 80}))
```

La instancia conserva la configuración compacta.

### Resultado

`{"monto":80}`.

## Para recordar

No confundir con `str.encode`, que convierte texto en bytes.
