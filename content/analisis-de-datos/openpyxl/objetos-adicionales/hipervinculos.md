---
titulo: Hipervínculos
orden: 40
busqueda:
  - hyperlink
  - enlace interno
  - enlace externo
plantilla: curso
---

## Explicación

hyperlink asocia un destino a una celda; su valor puede ser un texto distinto del destino.

## Ejemplo [1] · Enlazar la documentación

```python probar
ws['I1'] = 'Documentación'
ws['I1'].hyperlink = 'https://openpyxl.readthedocs.io/'
ws['I1'].style = 'Hyperlink'
print(ws['I1'].hyperlink.target)
```

### Resultado

https://openpyxl.readthedocs.io/.

## Para recordar

Un enlace no implica descargar ni abrir el destino desde Python.
