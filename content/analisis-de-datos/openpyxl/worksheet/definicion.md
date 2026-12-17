---
titulo: Hojas de cálculo
orden: 10
busqueda:
  - worksheet
  - hoja
  - pestaña
plantilla: curso
---

## Explicación

Una Worksheet representa una hoja dentro de un libro y permite acceder a sus celdas.

## Ejemplo [1] · Identificar las hojas del libro

```python probar
print(ws.title, wb.sheetnames)
```

### Resultado

Ventas ['Ventas', 'Resumen'].

## Para recordar

wb es el libro; ws es una hoja.
