---
titulo: LIKE parametrizado
orden: 60
busqueda:
  - like
  - comodín
  - búsqueda
plantilla: curso
---

## Explicación

El patrón se envía como valor; % y _ conservan su semántica SQL.

## Ejemplo [1] · Buscar nombres con M inicial

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    cur.execute("SELECT name FROM customers WHERE name LIKE %s", ("M%",))
    print(cur.fetchall())
```

### Resultado

[('Marta',)].

## Para recordar

Construye el patrón en Python y pásalo como parámetro.
