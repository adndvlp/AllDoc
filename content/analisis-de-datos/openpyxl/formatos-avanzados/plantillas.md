---
titulo: Plantillas xltx y xltm
orden: 40
busqueda:
  - xltx
  - xltm
  - plantilla
  - template
plantilla: curso
---

## Explicación

wb.template=True marca un libro como plantilla; la extensión debe corresponder al tipo de archivo.

## Ejemplo [1] · Crear un libro desde una plantilla

```python probar
wb.template = True
wb.save('plantilla.xltx')
libro = load_workbook('plantilla.xltx')
libro.template = False
libro.save('reporte_desde_plantilla.xlsx')
print(load_workbook('reporte_desde_plantilla.xlsx').template)
```

### Resultado

False; se crea un libro normal desde la plantilla.

## Para recordar

Para crear un xlsx a partir de una xltx, desactiva template antes de guardar.
