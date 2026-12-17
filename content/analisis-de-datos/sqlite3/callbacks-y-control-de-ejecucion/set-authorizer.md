---
titulo: set_authorizer()
orden: 40
busqueda:
  - authorizer
  - SQLITE_OK
  - SQLITE_DENY
  - SQLITE_IGNORE
plantilla: curso
---

## Explicación

Permite aceptar, denegar o ignorar acciones solicitadas por SQL.

## Ejemplo [1] · Impedir borrados

```python probar
def autorizar(accion, arg1, arg2, esquema, origen):
    if accion == sqlite3.SQLITE_DELETE:
        return sqlite3.SQLITE_DENY
    return sqlite3.SQLITE_OK
con.set_authorizer(autorizar)
try:
    con.execute("DELETE FROM contactos")
except sqlite3.DatabaseError as exc:
    print(exc.sqlite_errorname)
finally:
    con.set_authorizer(None)
```

El callback deniega la acción antes de ejecutar el borrado.

### Resultado

`SQLITE_AUTH`.

## Para recordar

SQLITE_DENY rechaza la acción; no confíes solo en filtros de texto.

## Nota

SQLITE_IGNORE tiene efectos específicos según la acción; por ejemplo puede devolver NULL para una lectura de columna.
