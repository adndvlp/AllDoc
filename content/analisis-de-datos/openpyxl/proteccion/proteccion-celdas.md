---
titulo: Protection()
orden: 20
busqueda:
  - bloquear celda
  - desbloquear
  - ocultar fórmula
plantilla: curso
---

## Explicación

locked y hidden indican si una celda se bloquea o si su fórmula se oculta al proteger la hoja.

## Ejemplo [1] · Permitir edición de una celda

```python probar
from openpyxl.styles import Protection
ws['D2'].protection = Protection(locked=False)
ws.protection.sheet = True
print(ws['D2'].protection.locked,ws['E2'].protection.locked)
```

### Resultado

False True; D2 sería editable y E2 bloqueada.

## Para recordar

Los flags de celda solo se aplican cuando la hoja está protegida.
