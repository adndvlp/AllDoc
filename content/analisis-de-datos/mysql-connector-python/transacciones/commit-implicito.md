---
titulo: Commit implícito
orden: 80
busqueda:
  - implicit commit
  - DDL
  - rollback
plantilla: curso
---

## Explicación

DDL ordinario como ALTER TABLE puede confirmar una transacción implícitamente.

## Ejemplo [1] · Consultar estado sin ejecutar DDL destructivo

```python
with abrir() as cnx:
    cnx.start_transaction()
    print(cnx.in_transaction)
    cnx.rollback()
```

### Resultado

True antes de revertir. Este ejemplo no ejecuta DDL persistente.

## Para recordar

No mezcles migraciones con DML que quieras revertir.

## Nota

Consulta la lista de instrucciones con commit implícito del manual de MySQL.
