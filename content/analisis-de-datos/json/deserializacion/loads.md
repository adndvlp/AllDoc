---
titulo: json.loads()
orden: 20
busqueda:
  - loads
  - string JSON
  - parse
plantilla: curso
---

## Explicación

`json.loads(s)` interpreta un documento completo contenido en una cadena, bytes o bytearray.

## Ejemplo [1] · Leer texto

```python probar
datos = json.loads('{"monto": 120.5}')
print(datos["monto"])
```

Se obtiene un diccionario.

### Resultado

`120.5`.

## Para recordar

No le pases la ruta de un archivo como si fuera su contenido.
