---
titulo: Fechas y horas
orden: 30
busqueda:
  - datetime
  - date
  - time
  - timedelta
plantilla: curso
---

## Explicación

DATE suele convertirse a date, DATETIME/TIMESTAMP a datetime y TIME a timedelta.

## Ejemplo [1] · Enviar una fecha Python

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    cur.execute("SELECT order_id FROM orders WHERE order_date >= %s ORDER BY order_id", (date(2026,3,1),))
    print(cur.fetchall())
```

### Resultado

[(105,)].

## Para recordar

TIMESTAMP depende de la zona horaria de sesión.
