---
titulo: ALTER TABLE y DROP TABLE
orden: 70
busqueda:
  - alter
  - drop
  - esquema
plantilla: curso
---

## Explicación

ALTER cambia la estructura; DROP elimina la tabla y sus datos.

## Ejemplo [1] · Añadir una columna y eliminar una tabla auxiliar

```python probar
con.execute("ALTER TABLE contactos ADD COLUMN origen TEXT")
print(con.execute("PRAGMA table_info(contactos)").fetchall()[-1][1])
con.execute("DROP TABLE contactos")
print(con.execute("SELECT name FROM sqlite_schema WHERE name = 'contactos'").fetchone())
```

Los cambios se hacen sobre la copia en memoria.

### Resultado

`origen` y `None`.

## Para recordar

DDL cambia la estructura, no solo registros.
