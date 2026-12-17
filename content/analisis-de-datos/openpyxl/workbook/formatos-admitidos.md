---
titulo: Archivos admitidos
orden: 50
busqueda:
  - xls
  - xlsb
  - formatos compatibles
  - extensiones
plantilla: curso
---

## Explicación

openpyxl trabaja con formatos OOXML de Excel: xlsx, xlsm, xltx y xltm.

## Ejemplo [1] · Detectar un archivo XLS no admitido

```python probar
from openpyxl.utils.exceptions import InvalidFileException
try:
    load_workbook('antiguo.xls')
except InvalidFileException:
    print('Formato no admitido')
```

### Resultado

Formato no admitido.

## Para recordar

No basta renombrar un archivo .xls a .xlsx.
