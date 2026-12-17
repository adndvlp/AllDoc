---
titulo: Resultados pendientes
orden: 60
busqueda:
  - Unread result found
  - unread_result
  - consume_results
plantilla: curso
---

## Explicación

Un cursor sin búfer puede impedir nuevas operaciones mientras quedan filas sin consumir.

## Ejemplo [1] · Consumir el resto antes de otra consulta

```python
with abrir() as cnx, cnx.cursor() as cur:
    cur.execute("SELECT customer_id FROM customers ORDER BY customer_id")
    print(cur.fetchone())
    cur.fetchall()
    cur.execute("SELECT 1")
    print(cur.fetchall())
```

### Resultado

(1,) y [(1,)].

## Para recordar

Consume resultados de todos los sets antes de reutilizar la conexión.
