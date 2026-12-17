---
titulo: decode()
orden: 30
busqueda:
  - decode
  - JSONDecoder
plantilla: curso
---

## Explicación

`JSONDecoder.decode(s)` convierte un documento completo en valores Python. En esta interfaz de clase, `s` es texto.

## Ejemplo [1] · Recuperar un importe

```python probar
decoder = json.JSONDecoder()
print(decoder.decode('{"monto": 80}')["monto"])
```

El diccionario devuelto permite acceder por clave.

### Resultado

`80`.

## Para recordar

El documento completo debe ser válido.
