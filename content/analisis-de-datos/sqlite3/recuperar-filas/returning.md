---
titulo: RETURNING
orden: 60
busqueda:
  - returning
  - insertar y recuperar
plantilla: curso
---

## Explicación

SQLite permite devolver columnas de las filas modificadas por INSERT, UPDATE o DELETE.

## Ejemplo [1] · Insertar y devolver el identificador

```python probar
cur = con.execute("INSERT INTO clientes(nombre) VALUES (?) RETURNING id, nombre", ("Elena",))
print(cur.fetchall())
```

No hace falta una consulta adicional para recuperar esos valores.

### Resultado

`[(5, 'Elena')]`.

## Para recordar

Usa execute y consume el resultado.

## Nota

SQLite 3.35 o posterior; executemany descarta las filas de RETURNING.
