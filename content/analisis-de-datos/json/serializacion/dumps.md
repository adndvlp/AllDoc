---
titulo: json.dumps()
orden: 20
busqueda:
  - dumps
  - dict a string
plantilla: curso
---

## Explicación

`json.dumps(obj)` devuelve una cadena JSON. No crea un archivo.

## Ejemplo [1] · Generar texto de un resumen

```python probar
s = json.dumps(resumen[0])
print(type(s).__name__, s)
```

El resumen tiene dos campos.

### Resultado

`str {"id": 101, "monto": 120.5}`.

## Para recordar

Guarda el retorno si necesitas reutilizarlo.
