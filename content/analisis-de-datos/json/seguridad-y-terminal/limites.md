---
titulo: Limitar tamaño y profundidad
orden: 20
busqueda:
  - límite de bytes
  - RecursionError
  - DoS
plantilla: curso
---

## Explicación

Limita los bytes antes de parsear; considera límites de profundidad, número de registros y tamaños de campos. El módulo no ofrece un parámetro general `max_depth`.

## Ejemplo [1] · Rechazar un archivo demasiado grande

```python probar
limite = 100
with open(ruta, "rb") as f:
    contenido = f.read(limite + 1)
if len(contenido) > limite:
    print("Excede el límite")
else:
    print(json.loads(contenido))
```

No se lee más del límite más un byte.

### Resultado

`Excede el límite`.

## Para recordar

Un límite de tamaño ayuda, pero no reemplaza otros controles de recursos.
