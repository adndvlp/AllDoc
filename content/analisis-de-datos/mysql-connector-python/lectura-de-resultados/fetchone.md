---
titulo: fetchone()
orden: 20
busqueda:
  - fetchone
  - None
plantilla: curso
---

## Explicación

Devuelve la siguiente fila o None si no quedan filas.

## Ejemplo [1] · Leer un resultado vacío

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    cur.execute("SELECT name FROM customers WHERE customer_id=99")
    print(cur.fetchone())
```

### Resultado

None.

## Para recordar

Comprueba None antes de acceder a una posición.
