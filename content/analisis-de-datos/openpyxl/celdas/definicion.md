---
titulo: Celdas y valores
orden: 10
busqueda:
  - celda
  - Cell
  - valor
plantilla: curso
---

## Explicación

Cell representa una celda y su contenido, coordenadas, tipo y formato.

## Ejemplo [1] · Leer el producto de la primera venta

```python probar
print(ws['B2'], ws['B2'].value)
```

### Resultado

Objeto Cell de Ventas!B2 y el texto Laptop.

## Para recordar

La celda es el objeto; .value es el contenido.
