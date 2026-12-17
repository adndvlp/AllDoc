---
titulo: Ancho y alto
orden: 20
busqueda:
  - width
  - height
  - autoajuste
plantilla: curso
---

## Explicación

column_dimensions y row_dimensions permiten ajustar anchos y alturas.

## Ejemplo [1] · Ajustar la columna Producto y la cabecera

```python probar
ws.column_dimensions['B'].width = 20
ws.row_dimensions[1].height = 28
print(ws.column_dimensions['B'].width, ws.row_dimensions[1].height)
```

### Resultado

20.0 28.0.

## Para recordar

openpyxl no calcula el AutoFit real de Excel; puedes aproximar el ancho a partir del texto.
