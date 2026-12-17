---
titulo: Placeholder ?
orden: 20
busqueda:
  - qmark
  - parámetros posicionales
  - tupla
plantilla: curso
---

## Explicación

Cada `?` recibe un valor de la secuencia en el mismo orden.

## Ejemplo [1] · Filtrar por estado y monto

```python probar
filas = con.execute("SELECT id FROM pedidos WHERE estado = ? AND monto >= ? ORDER BY id", ("completado", 12000)).fetchall()
print(filas)
```

No pongas comillas alrededor de ?.

### Resultado

`[(101,), (103,)]`.

## Para recordar

La cantidad de parámetros debe coincidir.
