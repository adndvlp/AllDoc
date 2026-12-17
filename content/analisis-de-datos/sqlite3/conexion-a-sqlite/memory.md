---
titulo: ":memory:"
orden: 30
busqueda:
  - memory
  - base temporal
  - pruebas
plantilla: curso
---

## Explicación

Crea una base privada en RAM para experimentos o pruebas.

## Ejemplo [1] · Comprobar el aislamiento

```python probar
with closing(sqlite3.connect(":memory:")) as a, \
     closing(sqlite3.connect(":memory:")) as b:
    a.execute("CREATE TABLE prueba(id INTEGER)")
    print(b.execute("SELECT count(*) FROM sqlite_schema").fetchone())
```

La tabla solo pertenece a la conexión a.

### Resultado

`(0,)`.

## Para recordar

Dos conexiones normales a :memory: no comparten datos.
