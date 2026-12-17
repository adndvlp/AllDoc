---
titulo: Ocultar filas y columnas
orden: 40
busqueda:
  - hidden
  - ocultar columnas
plantilla: curso
---

## Explicación

hidden controla la visibilidad sin borrar los datos.

## Ejemplo [1] · Ocultar una región y una fila

```python probar
ws.column_dimensions['C'].hidden = True
ws.row_dimensions[3].hidden = True
print(ws['C2'].value, ws.row_dimensions[3].hidden)
```

### Resultado

Norte True.

## Para recordar

Los datos ocultos siguen en el archivo.
