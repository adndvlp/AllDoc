---
titulo: getconfig() y setconfig()
orden: 30
busqueda:
  - getconfig setconfig SQLITE_DBCONFIG
plantilla: curso
---

## Explicación

Consultan o modifican opciones booleanas SQLITE_DBCONFIG de la conexión.

## Ejemplo [1] · Activar comprobación de claves foráneas

```python probar
if hasattr(sqlite3, "SQLITE_DBCONFIG_ENABLE_FKEY"):
    con.setconfig(sqlite3.SQLITE_DBCONFIG_ENABLE_FKEY, True)
    print(con.getconfig(sqlite3.SQLITE_DBCONFIG_ENABLE_FKEY))
```

Es una alternativa de API a configurar ciertas opciones del motor.

### Resultado

`True` si la opción está disponible.

## Para recordar

Las constantes disponibles dependen de SQLite.

## Nota

Python 3.12+; requiere la constante en la compilación.
