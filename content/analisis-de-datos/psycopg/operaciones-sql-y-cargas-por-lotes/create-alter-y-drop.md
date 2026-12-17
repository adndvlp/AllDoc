---
titulo: CREATE, ALTER y DROP
orden: 50
busqueda:
  - CREATE, ALTER y DROP
  - Crear y modificar una tabla temporal
  - Operaciones SQL y cargas por lotes
plantilla: curso
---

## Explicación

Las sentencias DDL modifican estructuras de la base de datos. PostgreSQL permite revertir muchas de ellas dentro de una transacción.

## Ejemplo [1] · Crear y modificar una tabla temporal

```python
cur.execute("CREATE TEMP TABLE demo_ddl (id integer)")
cur.execute("ALTER TABLE demo_ddl ADD COLUMN etiqueta text")
cur.execute("DROP TABLE demo_ddl")
print(cur.statusmessage)
```

DDL modifica estructura, no solo filas.

### Resultado

`DROP TABLE`; la tabla deja de existir.

## Para recordar

DDL modifica estructura, no solo filas.
