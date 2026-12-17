---
titulo: prepared=True
orden: 70
busqueda:
  - prepared cursor
  - statement preparado
plantilla: curso
---

## Explicación

Usa sentencias preparadas por el servidor mediante el protocolo binario.

## Ejemplo [1] · Reutilizar una consulta preparada

```python
with abrir() as cnx, cnx.cursor(prepared=True) as cur:
    sql = "SELECT name FROM customers WHERE customer_id=%s"
    for key in (1, 2):
        cur.execute(sql, (key,))
        print(cur.fetchall())
```

### Resultado

[('Ana',)] y [('Luis',)].

## Para recordar

Usa parámetros para los valores; no combines arbitrariamente opciones de cursor.
