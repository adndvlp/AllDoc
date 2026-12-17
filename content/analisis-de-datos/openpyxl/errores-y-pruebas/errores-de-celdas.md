---
titulo: IllegalCharacterError y coordenadas inválidas
orden: 40
busqueda:
  - IllegalCharacterError
  - CellCoordinatesException
plantilla: curso
---

## Explicación

Ciertos caracteres de control no pueden almacenarse; las coordenadas deben cumplir la sintaxis de Excel.

## Ejemplo [1] · Capturar entradas de celda inválidas

```python probar
from openpyxl.utils.exceptions import IllegalCharacterError, CellCoordinatesException
from openpyxl.utils.cell import coordinate_from_string
try:
    ws['H1'] = 'dato'+chr(1)
except IllegalCharacterError:
    print('Caracter ilegal')
try:
    coordinate_from_string('A0')
except CellCoordinatesException:
    print('Coordenada invalida')
```

### Resultado

Caracter ilegal; Coordenada invalida.

## Para recordar

Limpia caracteres de control ilegales sin borrar caracteres válidos como tildes.
