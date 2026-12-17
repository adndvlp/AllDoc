---
titulo: in_transaction
orden: 70
busqueda:
  - in_transaction
  - estado activo
plantilla: curso
---

## Explicación

Indica si SQLite está dentro de una transacción de bajo nivel.

## Ejemplo [1] · Observar un BEGIN

```python probar
print(con.in_transaction)
con.execute("BEGIN")
print(con.in_transaction)
con.execute("ROLLBACK")
```

El atributo no modifica el estado.

### Resultado

`False`, `True`.

## Para recordar

No es sinónimo de autocommit de Python.
