---
titulo: execute y consultas SQL
orden: 10
busqueda:
  - execute
  - query
  - SQL
plantilla: curso
---

## Explicación

execute() envía una instrucción SQL; las filas se recuperan después con fetch.

## Ejemplo [1] · Ejecutar un SELECT

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    cur.execute("SELECT COUNT(*) FROM orders")
    print(cur.fetchone())
```

### Resultado

(5,).

## Para recordar

execute no devuelve la lista de filas.
