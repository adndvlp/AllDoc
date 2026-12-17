---
titulo: WriteOnlyCell()
orden: 50
busqueda:
  - WriteOnlyCell
  - estilos streaming
plantilla: curso
---

## Explicación

Permite preparar estilos o comentarios para una celda en una hoja write_only.

## Ejemplo [1] · Crear una cabecera con estilo en streaming

```python probar
from openpyxl.cell import WriteOnlyCell
from openpyxl.styles import Font
libro = Workbook(write_only=True)
hoja = libro.create_sheet()
hoja.freeze_panes = 'A2'
c = WriteOnlyCell(hoja,value='Importe')
c.font = Font(bold=True)
hoja.append([c])
hoja.append([1600])
libro.save('stream.xlsx')
print(load_workbook('stream.xlsx').active['A1'].font.bold)
```

### Resultado

True.

## Para recordar

Configura vistas y otras propiedades previas a las celdas antes de append().
