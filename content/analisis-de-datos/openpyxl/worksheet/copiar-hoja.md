---
titulo: copy_worksheet()
orden: 60
busqueda:
  - duplicar pestaña
  - copia de hoja
plantilla: curso
---

## Explicación

Copia celdas y algunas propiedades de una hoja dentro del mismo libro.

## Ejemplo [1] · Duplicar Ventas

```python probar
copia = wb.copy_worksheet(ws)
copia.title = 'Copia'
print(copia['B2'].value, ws.title)
```

### Resultado

Laptop Ventas.

## Para recordar

No copia todos los objetos (por ejemplo gráficos e imágenes); no funciona entre libros.
