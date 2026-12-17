---
titulo: WITHOUT ROWID
orden: 80
busqueda:
  - without rowid
  - clave natural
plantilla: curso
---

## Explicación

Almacena una tabla según su clave primaria declarada, sin ROWID interno.

## Ejemplo [1] · Crear una tabla con clave textual

```python probar
con.execute("CREATE TABLE codigos(codigo TEXT PRIMARY KEY) WITHOUT ROWID")
con.execute("INSERT INTO codigos VALUES ('MX')")
print(con.execute("SELECT codigo FROM codigos").fetchone())
```

La clave textual identifica la fila.

### Resultado

`('MX',)`.

## Para recordar

lastrowid no registra inserciones en estas tablas.
