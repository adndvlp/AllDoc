---
titulo: remove()
orden: 50
busqueda:
  - borrar hoja
  - del wb
plantilla: curso
---

## Explicación

remove() elimina un objeto Worksheet del libro.

## Ejemplo [1] · Eliminar Resumen

```python probar
wb.remove(resumen)
print(wb.sheetnames)
```

### Resultado

['Ventas'].

## Para recordar

Conserva al menos una hoja visible para guardar.
