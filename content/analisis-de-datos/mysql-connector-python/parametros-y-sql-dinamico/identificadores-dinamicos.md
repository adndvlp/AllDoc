---
titulo: Identificadores dinámicos
orden: 70
busqueda:
  - order by dinámico
  - whitelist
  - identifiers
plantilla: curso
---

## Explicación

Los parámetros representan datos, no nombres de tablas, columnas ni palabras SQL.

## Ejemplo [1] · Elegir una columna de orden segura

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    permitidas = {"name", "customer_id"}
    col = "name"
    if col not in permitidas:
        raise ValueError("Columna no permitida")
    cur.execute(f"SELECT name FROM customers ORDER BY {col}")
    print(cur.fetchall())
```

### Resultado

Ana, Diego, Luis, Marta.

## Para recordar

Valida los identificadores contra una lista cerrada.
