---
titulo: API 2.0 y código legado
orden: 50
busqueda:
  - API 2.0 y código legado
  - Consultar con la API 2.0
plantilla: curso
---

## Explicación

La API 2.0 ejecuta mediante Connection o Session y usa select() moderno. Query sigue existiendo como API heredada del ORM.

## Ejemplo [1] · Consultar con la API 2.0

```python probar
with engine.connect() as conn:
    print(conn.execute(select(clientes.c.nombre).where(clientes.c.id == 1)).scalar_one())
```

No uses engine.execute() ni select([columna]) en código nuevo.

### Resultado · Ver resultado

Ana

## Para recordar

No uses engine.execute() ni select([columna]) en código nuevo.
