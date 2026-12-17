---
titulo: create_sheet() y title
orden: 40
busqueda:
  - agregar hoja
  - renombrar pestaña
plantilla: curso
---

## Explicación

create_sheet() agrega una hoja; title permite cambiar su nombre.

## Ejemplo [1] · Crear y renombrar una pestaña

```python probar
hoja = wb.create_sheet('Borrador', index=0)
hoja.title = 'Reporte'
print(wb.sheetnames)
```

### Resultado

['Reporte', 'Ventas', 'Resumen'].

## Para recordar

Puedes elegir su posición con index.
