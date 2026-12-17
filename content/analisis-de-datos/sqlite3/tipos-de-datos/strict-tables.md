---
titulo: STRICT TABLES
orden: 30
busqueda:
  - strict
  - tipos estrictos
plantilla: curso
---

## Explicación

Restringe los valores a tipos admitidos y rechaza conversiones incompatibles.

## Ejemplo [1] · Rechazar texto incompatible

```python probar
con.execute("CREATE TABLE prueba(valor INTEGER) STRICT")
try:
    con.execute("INSERT INTO prueba VALUES (?)", ("abc",))
except sqlite3.IntegrityError:
    print("Tipo rechazado")
```

Los tipos admitidos son INT, INTEGER, REAL, TEXT, BLOB y ANY.

### Resultado

`Tipo rechazado`.

## Para recordar

Admite conversiones sin pérdida.

## Nota

SQLite 3.37+.
