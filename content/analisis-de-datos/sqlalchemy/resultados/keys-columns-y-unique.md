---
titulo: keys(), columns() y unique()
orden: 90
busqueda:
  - keys(), columns() y unique()
  - Elegir una columna y deduplicar
plantilla: curso
---

## Explicación

keys() enumera nombres; columns() restringe columnas del resultado; unique() filtra duplicados en Python.

## Ejemplo [1] · Elegir una columna y deduplicar

```python probar
with engine.connect() as conn:
    r = conn.execute(select(clientes.c.id, clientes.c.pais).order_by(clientes.c.id))
    print(list(r.keys()))
    print(r.columns("pais").unique().all())
```

unique() no es SELECT DISTINCT.

### Resultado · Ver resultado

```text
['id', 'pais']
[('MX',), ('ES',), (None,)]
```

## Para recordar

unique() no es SELECT DISTINCT.
