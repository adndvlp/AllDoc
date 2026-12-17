---
titulo: Inspeccionar OOXML
orden: 80
busqueda:
  - OOXML
  - ZIP
  - XML
  - estructura de excel
plantilla: curso
---

## Explicación

Un xlsx contiene partes XML empaquetadas en ZIP que describen hojas, estilos y otros objetos.

## Ejemplo [1] · Inspeccionar partes de un archivo XLSX

```python probar
from zipfile import ZipFile
with ZipFile('ventas_base.xlsx') as z:
    print('xl/workbook.xml' in z.namelist())
    print('xl/worksheets/sheet1.xml' in z.namelist())
```

### Resultado

True; True.

## Para recordar

Útil para diagnóstico; editar XML manualmente puede romper relaciones y contenido.
