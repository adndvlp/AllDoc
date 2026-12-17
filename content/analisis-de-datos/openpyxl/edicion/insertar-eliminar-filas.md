---
titulo: insert_rows() y delete_rows()
orden: 30
busqueda:
  - insert_rows
  - delete_rows
  - desplazar filas
plantilla: curso
---

## Explicación

Inserta filas antes de un índice o elimina una cantidad desde ese índice.

## Ejemplo [1] · Insertar y retirar una fila vacía

```python probar
ws.insert_rows(2, amount=1)
print(ws['A2'].value, ws['A3'].value)
ws.delete_rows(2, amount=1)
print(ws['A2'].value)
```

### Resultado

None 101; luego 101.

## Para recordar

amount indica cuántas filas se insertan o eliminan.
