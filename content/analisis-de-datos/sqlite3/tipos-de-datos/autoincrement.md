---
titulo: AUTOINCREMENT
orden: 70
busqueda:
  - autoincrement
  - secuencia
plantilla: curso
---

## Explicación

Evita reutilizar ROWID previamente confirmados de esa tabla.

## Ejemplo [1] · Comprobar que no se reutiliza un id

```python probar
con.execute("CREATE TABLE secuencia(id INTEGER PRIMARY KEY AUTOINCREMENT)")
con.execute("INSERT INTO secuencia DEFAULT VALUES")
con.execute("DELETE FROM secuencia")
print(con.execute("INSERT INTO secuencia DEFAULT VALUES").lastrowid)
```

El identificador 1 no se reutiliza.

### Resultado

`2`.

## Para recordar

INTEGER PRIMARY KEY suele bastar; AUTOINCREMENT cuesta más.
