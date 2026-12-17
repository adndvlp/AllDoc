---
titulo: Parámetros y SQL dinámico
orden: 10
busqueda:
  - parameterized query
  - placeholders
  - SQL injection
plantilla: curso
---

## Explicación

Los parámetros transmiten valores separados de la plantilla SQL; el controlador se ocupa de adaptarlos.

## Ejemplo [1] · Filtrar por un valor Python

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    cur.execute("SELECT name FROM customers WHERE customer_id=%s", (1,))
    print(cur.fetchone())
```

### Resultado

('Ana',).

## Para recordar

No interpoles valores con f-strings ni concatenación.
