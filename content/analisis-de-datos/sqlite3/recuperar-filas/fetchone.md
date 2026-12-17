---
titulo: fetchone()
orden: 20
busqueda:
  - fetchone
  - una fila
  - None
plantilla: curso
---

## Explicación

Recupera la próxima fila, o None cuando no quedan filas.

## Ejemplo [1] · Leer una fila y agotar el resultado

```python probar
cur = con.execute("SELECT nombre FROM clientes WHERE id = 1")
print(cur.fetchone())
print(cur.fetchone())
```

Una tupla con None dentro no equivale a ausencia de fila.

### Resultado

`('Ana',)` y `None`.

## Para recordar

Cada llamada avanza el cursor.
