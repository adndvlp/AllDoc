---
titulo: Cursor sin búfer
orden: 50
busqueda:
  - unbuffered
  - streaming
  - unread result
plantilla: curso
---

## Explicación

Lee las filas a medida que se solicitan; es el comportamiento por defecto.

## Ejemplo [1] · Procesar filas sin precargarlas

```python
with abrir() as cnx, cnx.cursor(buffered=False) as cur:
    cur.execute("SELECT name FROM customers ORDER BY customer_id")
    for row in cur:
        print(row[0])
```

### Resultado

Ana, Luis, Marta y Diego, una línea por cliente.

## Para recordar

Consume todo el resultado antes de otra operación en la misma conexión.
