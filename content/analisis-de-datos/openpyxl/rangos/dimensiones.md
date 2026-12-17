---
titulo: Dimensiones
orden: 60
busqueda:
  - última fila
  - última columna
  - dimensions
plantilla: curso
---

## Explicación

max_row, max_column, min_row, min_column y calculate_dimension() describen el rectángulo de celdas registrado.

## Ejemplo [1] · Consultar los límites de Ventas

```python probar
print(ws.min_row, ws.max_row, ws.min_column, ws.max_column)
print(ws.dimensions, ws.calculate_dimension())
```

### Resultado

1 6 1 7; A1:G6 A1:G6.

## Para recordar

Una celda vacía creada o formateada puede ampliar las dimensiones; no son un conteo de registros útiles.
