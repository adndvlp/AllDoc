---
titulo: Cuadrícula, zoom y pestaña
orden: 60
busqueda:
  - showGridLines
  - zoomScale
  - tabColor
plantilla: curso
---

## Explicación

sheet_view y sheet_properties ajustan cuadrícula, zoom y color de pestaña.

## Ejemplo [1] · Configurar la vista inicial

```python probar
ws.sheet_view.showGridLines = False
ws.sheet_view.zoomScale = 90
ws.sheet_properties.tabColor = 'FF24527A'
print(ws.sheet_view.showGridLines, ws.sheet_view.zoomScale)
```

### Resultado

False 90.

## Para recordar

Son preferencias de visualización del libro.
