---
titulo: sqlite_errorcode y sqlite_errorname
orden: 60
busqueda:
  - sqlite_errorcode
  - sqlite_errorname
  - SQLITE_*
plantilla: curso
---

## Explicación

Las excepciones procedentes de SQLite pueden exponer un código numérico y un nombre simbólico.

## Ejemplo [1] · Identificar una clave primaria repetida

```python probar
try:
    con.execute("INSERT INTO clientes(id, nombre) VALUES (1, 'Otra')")
except sqlite3.IntegrityError as exc:
    print(exc.sqlite_errorname)
    print(exc.sqlite_errorcode == sqlite3.SQLITE_CONSTRAINT_PRIMARYKEY)
```

Los atributos identifican el error del motor.

### Resultado

`SQLITE_CONSTRAINT_PRIMARYKEY`, `True`.

## Para recordar

Usa constantes para distinguir errores.

## Nota

Python 3.11+. No todos los errores generados por Python los incluyen.
