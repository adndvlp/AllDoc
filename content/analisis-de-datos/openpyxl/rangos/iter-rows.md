---
titulo: iter_rows()
orden: 30
busqueda:
  - min_row
  - max_row
  - min_col
  - max_col
plantilla: curso
---

## Explicación

Permite recorrer un rectángulo por filas con límites explícitos.

## Ejemplo [1] · Recorrer las dos primeras ventas

```python probar
for fila in ws.iter_rows(min_row=2,max_row=3,min_col=1,max_col=2):
    print([c.value for c in fila])
```

### Resultado

[101, 'Laptop']; [102, 'Mouse'].

## Para recordar

min_row=2 evita la cabecera.
