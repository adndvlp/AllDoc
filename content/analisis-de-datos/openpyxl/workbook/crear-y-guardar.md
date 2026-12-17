---
titulo: Crear y guardar
orden: 20
busqueda:
  - crear archivo
  - save
  - exportar excel
plantilla: curso
---

## Explicación

save() escribe el estado del libro en un archivo .xlsx.

## Ejemplo [1] · Guardar un reporte nuevo

```python probar
libro = Workbook()
libro.active['A1'] = 'Reporte'
libro.save('reporte.xlsx')
print(Path('reporte.xlsx').exists())
```

### Resultado

True; reporte.xlsx contiene Sheet!A1 = Reporte.

## Para recordar

Guardar no es lo mismo que modificar en memoria.
