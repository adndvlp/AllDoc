---
titulo: Calendarios 1900 y 1904
orden: 40
busqueda:
  - epoch
  - serial
  - WINDOWS_EPOCH
  - MAC_EPOCH
plantilla: curso
---

## Explicación

wb.epoch indica el sistema de fechas; las utilidades to_excel y from_excel convierten seriales.

## Ejemplo [1] · Comparar seriales de ambos calendarios

```python probar
from openpyxl.utils.datetime import to_excel, WINDOWS_EPOCH, MAC_EPOCH
f = date(2026,8,1)
print(to_excel(f,WINDOWS_EPOCH)-to_excel(f,MAC_EPOCH))
```

### Resultado

1462.0.

## Para recordar

Un mismo serial significa otra fecha según el calendario; Excel conserva una anomalía histórica de 1900.
