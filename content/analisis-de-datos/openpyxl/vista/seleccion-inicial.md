---
titulo: Selección inicial
orden: 70
busqueda:
  - activeCell
  - sqref
  - seleccionar celda
plantilla: curso
---

## Explicación

La selección de la vista controla qué celda aparece activa al abrir la hoja.

## Ejemplo [1] · Seleccionar la celda D2

```python probar
sel = ws.sheet_view.selection[0]
sel.activeCell = 'D2'
sel.sqref = 'D2'
print(sel.activeCell)
```

### Resultado

D2.

## Para recordar

La selección no modifica el contenido.
