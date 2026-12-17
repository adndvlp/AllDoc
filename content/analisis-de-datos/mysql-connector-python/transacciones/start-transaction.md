---
titulo: start_transaction()
orden: 50
busqueda:
  - start_transaction
  - begin
  - in_transaction
plantilla: curso
---

## Explicación

Inicia explícitamente una transacción, con opciones de aislamiento y acceso.

## Ejemplo [1] · Comprobar si hay una transacción activa

```python
with abrir() as cnx:
    cnx.start_transaction()
    print(cnx.in_transaction)
    cnx.rollback()
    print(cnx.in_transaction)
```

### Resultado

True y False.

## Para recordar

Iníciala antes de que otra instrucción abra una transacción.
