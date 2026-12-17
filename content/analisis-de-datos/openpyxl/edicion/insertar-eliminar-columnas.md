---
titulo: insert_cols() y delete_cols()
orden: 40
busqueda:
  - insert_cols
  - delete_cols
plantilla: curso
---

## Explicación

Inserta o borra columnas por su índice numérico.

## Ejemplo [1] · Insertar y retirar una columna vacía

```python probar
ws.insert_cols(2)
print(ws['B1'].value, ws['C1'].value)
ws.delete_cols(2)
print(ws['B1'].value)
```

### Resultado

None Producto; luego Producto.

## Para recordar

Insertar en 2 desplaza la antigua B a C.
