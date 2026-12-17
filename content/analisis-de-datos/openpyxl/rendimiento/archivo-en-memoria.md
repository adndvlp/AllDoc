---
titulo: BytesIO
orden: 70
busqueda:
  - BytesIO
  - descarga web
  - memoria
plantilla: curso
---

## Explicación

BytesIO permite guardar y cargar un libro en un búfer binario sin archivo intermedio.

## Ejemplo [1] · Guardar el libro en un búfer

```python probar
from io import BytesIO
buf = BytesIO()
wb.save(buf)
buf.seek(0)
print(load_workbook(buf)['Ventas']['A2'].value)
```

### Resultado

101\.

## Para recordar

Rebobina con seek(0) antes de entregar o leer el contenido.
