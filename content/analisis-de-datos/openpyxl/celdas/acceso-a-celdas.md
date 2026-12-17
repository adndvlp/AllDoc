---
titulo: Notación A1 y cell()
orden: 20
busqueda:
  - A1
  - ws.cell
  - índices
plantilla: curso
---

## Explicación

Puedes seleccionar una celda por su dirección o por índices de fila y columna.

## Ejemplo [1] · Leer las unidades de dos formas

```python probar
print(ws['D2'].value, ws.cell(row=2, column=4).value)
```

### Resultado

2 2.

## Para recordar

Los índices de Excel son base 1.
