---
titulo: Formato de salida
orden: 10
busqueda:
  - formatear
  - pretty print
  - compactar
plantilla: curso
---

## Explicación

Los parámetros de `dump` y `dumps` permiten ajustar la representación textual sin cambiar la estructura de datos.

## Ejemplo [1] · Comparar dos representaciones

```python probar
obj = {"id": 101}
a = json.dumps(obj)
b = json.dumps(obj, indent=2)
print(a == b, json.loads(a) == json.loads(b))
```

Las cadenas difieren, los objetos no.

### Resultado

`False True`.

## Para recordar

La presentación y el contenido son decisiones distintas.
