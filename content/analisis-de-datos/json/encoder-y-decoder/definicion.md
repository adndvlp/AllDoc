---
titulo: JSONEncoder y JSONDecoder
orden: 10
busqueda:
  - encoder decoder
  - clases json
plantilla: curso
---

## Explicación

`JSONEncoder` y `JSONDecoder` son las clases que realizan la codificación y la decodificación. Se pueden instanciar o extender para personalizar el comportamiento.

## Ejemplo [1] · Usar una instancia

```python probar
encoder = json.JSONEncoder()
decoder = json.JSONDecoder()
print(decoder.decode(encoder.encode({"id": 101})))
```

Se realiza la ida y vuelta con métodos de las clases.

### Resultado

`{'id': 101}`.

## Para recordar

Las funciones `dumps` y `loads` son la interfaz habitual.
