---
titulo: merge_cells() y unmerge_cells()
orden: 60
busqueda:
  - combinar celdas
  - descombinar
plantilla: curso
---

## Explicación

Combina un rectángulo en una celda visual; solo conserva el valor de la superior izquierda.

## Ejemplo [1] · Combinar el título de un reporte

```python probar
resumen['A4'] = 'Reporte mensual'
resumen.merge_cells('A4:C4')
print(resumen['A4'].value, type(resumen['B4']).__name__)
resumen.unmerge_cells('A4:C4')
print(resumen['B4'].value)
```

### Resultado

Reporte mensual MergedCell; después None.

## Para recordar

Las demás celdas combinadas no son editables y sus valores previos se pierden.
