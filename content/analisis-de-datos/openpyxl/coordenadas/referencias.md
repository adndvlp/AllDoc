---
titulo: coordinate_from_string() y absolute_coordinate()
orden: 30
busqueda:
  - coordenada A1
  - dólar
  - referencia absoluta
plantilla: curso
---

## Explicación

Descomponen una dirección de celda o convierten una referencia a absoluta.

## Ejemplo [1] · Descomponer y fijar C12

```python probar
from openpyxl.utils.cell import coordinate_from_string, absolute_coordinate
print(coordinate_from_string('C12'), absolute_coordinate('C12'))
```

### Resultado

('C', 12) $C$12.

## Para recordar

coordinate_from_string devuelve letra y fila.
