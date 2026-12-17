---
titulo: fetchone
orden: 20
busqueda:
  - fetchone
  - Leer un NULL y luego el final
  - Recuperación de resultados
plantilla: curso
---

## Explicación

Devuelve la siguiente fila o `None` cuando no quedan filas.

## Ejemplo [1] · Leer un NULL y luego el final

```python
cur.execute("SELECT pais FROM clientes WHERE id=4")
print(cur.fetchone())
print(cur.fetchone())
```

Una fila `(None,)` no es lo mismo que no tener fila.

### Resultado

`(None,)`, luego `None`.

## Para recordar

Una fila `(None,)` no es lo mismo que no tener fila.
