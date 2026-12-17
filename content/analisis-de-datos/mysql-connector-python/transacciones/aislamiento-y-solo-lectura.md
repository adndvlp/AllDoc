---
titulo: Aislamiento y solo lectura
orden: 60
busqueda:
  - READ COMMITTED
  - REPEATABLE READ
  - readonly
plantilla: curso
---

## Explicación

El aislamiento regula la visibilidad de cambios concurrentes; readonly limita escrituras en tablas permanentes.

## Ejemplo [1] · Abrir una lectura explícita

```python
with abrir() as cnx:
    cnx.start_transaction(isolation_level="READ COMMITTED", readonly=True)
    print(cnx.in_transaction)
    cnx.rollback()
```

### Resultado

True.

## Para recordar

Se aplica a la transacción iniciada.
