---
titulo: Transacciones
orden: 10
busqueda:
  - Definición
  - Confirmar un cambio
plantilla: curso
---

## Explicación

Una transacción agrupa operaciones que se confirman juntas o se revierten. SQLAlchemy 2.0 inicia una transacción al ejecutar la primera sentencia.

## Ejemplo [1] · Confirmar un cambio

```python probar
with engine.begin() as conn:
    conn.execute(update(pedidos).where(pedidos.c.id==101).values(monto=120))
valor(select(pedidos.c.monto).where(pedidos.c.id==101))
```

commit confirma; rollback descarta los cambios pendientes.

### Resultado · Ver resultado

120

## Para recordar

commit confirma; rollback descarta los cambios pendientes.
