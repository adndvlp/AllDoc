---
titulo: ON CONFLICT y UPSERT
orden: 80
busqueda:
  - upsert
  - do update
  - do nothing
  - ignore
  - replace
plantilla: curso
---

## Explicación

ON CONFLICT permite actualizar o ignorar una inserción que choca con una clave única.

## Ejemplo [1] · Actualizar un cliente si ya existe

```python probar
con.execute("""INSERT INTO clientes(id, nombre) VALUES (?, ?)
ON CONFLICT(id) DO UPDATE SET nombre = excluded.nombre""", (1, "Ana Maria"))
print(con.execute("SELECT nombre FROM clientes WHERE id = 1").fetchone())
```

excluded contiene los valores que se intentaron insertar.

### Resultado

`('Ana Maria',)`.

## Para recordar

UPSERT no es lo mismo que INSERT OR REPLACE.

## Nota

SQLite 3.24+ para UPSERT. OR REPLACE puede borrar la fila conflictiva antes de insertar; puede afectar relaciones.
