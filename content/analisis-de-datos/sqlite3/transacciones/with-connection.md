---
titulo: with Connection
orden: 80
busqueda:
  - with
  - context manager
plantilla: curso
---

## Explicación

Confirma al salir normalmente o revierte al salir con excepción si hay una transacción aplicable.

## Ejemplo [1] · Revertir un bloque fallido

```python probar
con.autocommit = False
try:
    with con:
        con.execute("UPDATE clientes SET pais = 'Spain' WHERE id = 4")
        raise ValueError("Validación fallida")
except ValueError:
    pass
print(con.execute("SELECT pais FROM clientes WHERE id = 4").fetchone())
```

El error sale del bloque y provoca rollback.

### Resultado

`(None,)`.

## Para recordar

with con no cierra la conexión.

## Nota

Con autocommit=True el administrador de contexto no confirma ni revierte.
