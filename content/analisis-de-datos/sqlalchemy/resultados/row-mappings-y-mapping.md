---
titulo: Row, mappings() y _mapping
orden: 80
busqueda:
  - Row, mappings() y _mapping
  - Convertir filas a diccionarios
plantilla: curso
---

## Explicación

Row tiene acceso posicional y por atributo; mappings() entrega RowMapping con acceso por clave.

## Ejemplo [1] · Convertir filas a diccionarios

```python probar
with engine.connect() as conn:
    stmt = select(clientes.c.id, clientes.c.nombre).where(clientes.c.id==1)
    row = conn.execute(stmt).one()
    print(row.nombre, dict(row._mapping), row._asdict())
    print(dict(conn.execute(stmt).mappings().one()))
```

dict(row._mapping) convierte una fila en diccionario.

### Resultado · Ver resultado

```text
Ana {'id': 1, 'nombre': 'Ana'} {'id': 1, 'nombre': 'Ana'}
{'id': 1, 'nombre': 'Ana'}
```

## Para recordar

dict(row._mapping) convierte una fila en diccionario.
