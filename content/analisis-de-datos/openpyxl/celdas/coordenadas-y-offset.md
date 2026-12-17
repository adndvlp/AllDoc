---
titulo: Coordenadas y offset()
orden: 50
busqueda:
  - fila columna
  - coordenada
  - celda vecina
plantilla: curso
---

## Explicación

row, column y coordinate identifican la posición; offset() accede a una celda relativa.

## Ejemplo [1] · Obtener la posición y la región vecina

```python probar
c = ws['B2']
print(c.row, c.column, c.coordinate, c.offset(column=1).value)
```

### Resultado

2 2 B2 Norte.

## Para recordar

offset usa desplazamientos, no índices absolutos.
