---
titulo: isolation_level
orden: 50
busqueda:
  - isolation_level
  - legacy
plantilla: curso
---

## Explicación

En modo legado controla el BEGIN implícito de DML: DEFERRED, IMMEDIATE, EXCLUSIVE o None.

## Ejemplo [1] · Abrir una transacción implícita

```python probar
con.autocommit = sqlite3.LEGACY_TRANSACTION_CONTROL
con.isolation_level = "IMMEDIATE"
con.execute("UPDATE clientes SET pais = 'Spain' WHERE id = 4")
print(con.in_transaction)
con.rollback()
```

El primer DML abre una transacción si no existía.

### Resultado

`True`.

## Para recordar

No tiene efecto fuera del modo legado.

## Nota

None deshabilita el inicio implícito.
