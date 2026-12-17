---
titulo: Lectura de resultados
orden: 10
busqueda:
  - fetch
  - resultados
plantilla: curso
---

## Explicación

fetchone, fetchmany y fetchall recuperan las filas que quedan pendientes en el cursor.

## Ejemplo [1] · Leer todas las filas de un resultado

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    cur.execute("SELECT customer_id FROM customers ORDER BY customer_id")
    print(cur.fetchall())
```

### Resultado

[(1,), (2,), (3,), (4,)].

## Para recordar

Cada lectura avanza la posición del cursor.
