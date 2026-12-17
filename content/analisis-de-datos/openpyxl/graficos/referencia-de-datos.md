---
titulo: Reference()
orden: 20
busqueda:
  - Reference
  - min_col
  - max_row
plantilla: curso
---

## Explicación

Reference define una región de datos usada en series o categorías.

## Ejemplo [1] · Referenciar las unidades sin cabecera

```python probar
from openpyxl.chart import Reference
r = Reference(ws,min_col=4,min_row=2,max_row=6)
print(str(r))
```

### Resultado

'Ventas'!$D$2:$D$6.

## Para recordar

Incluye la cabecera solo cuando titles_from_data=True la va a consumir.

## Nota

El efecto visual o de cálculo se observa en Excel; el código configura o almacena sus propiedades.
