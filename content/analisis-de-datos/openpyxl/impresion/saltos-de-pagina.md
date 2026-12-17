---
titulo: Saltos de página
orden: 60
busqueda:
  - Break
  - row_breaks
  - col_breaks
plantilla: curso
---

## Explicación

Break agrega saltos manuales de fila o columna.

## Ejemplo [1] · Configurar un salto manual

```python probar
from openpyxl.worksheet.pagebreak import Break
ws.row_breaks.append(Break(id=3))
print(ws.row_breaks.brk[0].id)
```

### Resultado

3; salto manual asociado a la fila 3.

## Para recordar

La aplicación de impresión puede ajustar los saltos según su configuración.

## Nota

El efecto visual o de cálculo se observa en Excel; el código configura o almacena sus propiedades.
