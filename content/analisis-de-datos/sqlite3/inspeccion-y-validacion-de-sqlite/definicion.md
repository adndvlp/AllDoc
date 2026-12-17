---
titulo: Inspección y validación de SQLite
orden: 10
busqueda:
  - pragma
  - sqlite_schema
  - inspección
plantilla: curso
---

## Explicación

sqlite_schema y PRAGMA permiten conocer estructura y configuración de una base.

## Ejemplo [1] · Listar tablas

```python probar
print(con.execute("SELECT name FROM sqlite_schema WHERE type = 'table' ORDER BY name").fetchall())
```

sqlite_schema es el catálogo de objetos.

### Resultado

`[('clientes',), ('contactos',), ('pedidos',)]`.

## Para recordar

Consulta el esquema antes de asumir nombres.
