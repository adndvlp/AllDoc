---
titulo: Agrupar filas y columnas
orden: 50
busqueda:
  - outline
  - group
  - agrupar filas
plantilla: curso
---

## Explicación

group() crea niveles de esquema que se pueden expandir y contraer.

## Ejemplo [1] · Agrupar tres filas de datos

```python probar
ws.row_dimensions.group(2,4,outline_level=1,hidden=True)
print(ws.row_dimensions[3].outlineLevel, ws.row_dimensions[3].hidden)
```

### Resultado

1 True.

## Para recordar

Agrupar no resume datos; solo organiza la vista.
