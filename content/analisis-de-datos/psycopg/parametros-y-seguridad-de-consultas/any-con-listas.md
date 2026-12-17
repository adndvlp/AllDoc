---
titulo: ANY con listas
orden: 80
busqueda:
  - ANY con listas
  - Consultar dos IDs
  - Parámetros y seguridad de consultas
plantilla: curso
---

## Explicación

`= ANY(%s)` compara un valor con los elementos de un arreglo PostgreSQL adaptado desde una lista Python.

## Ejemplo [1] · Consultar dos IDs

```python
cur.execute("SELECT nombre FROM clientes WHERE id = ANY(%s) ORDER BY id", ([1, 3],))
print(cur.fetchall())
```

Para una lista variable, usar ANY en vez de `IN %s`.

### Resultado

`[('Ana',), ('Marta',)]`.

## Para recordar

Para una lista variable, usar ANY en vez de `IN %s`.

## Nota

Una lista vacía funciona con el tipo determinado por la comparación; `IN ()` no es sintaxis válida.
