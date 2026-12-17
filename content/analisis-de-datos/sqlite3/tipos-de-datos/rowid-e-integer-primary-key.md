---
titulo: ROWID e INTEGER PRIMARY KEY
orden: 60
busqueda:
  - rowid
  - id automático
plantilla: curso
---

## Explicación

ROWID identifica filas de tablas ordinarias; INTEGER PRIMARY KEY suele ser su alias.

## Ejemplo [1] · Obtener un identificador generado

```python probar
con.execute("INSERT INTO clientes(nombre) VALUES ('Elena')")
print(con.execute("SELECT rowid, id FROM clientes WHERE nombre = 'Elena'").fetchone())
```

SQLite asigna el identificador omitido.

### Resultado

`(5, 5)`.

## Para recordar

No toda PRIMARY KEY es alias de ROWID.
