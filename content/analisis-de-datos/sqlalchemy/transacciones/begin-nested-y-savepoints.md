---
titulo: begin_nested() y savepoints
orden: 50
busqueda:
  - begin_nested() y savepoints
  - Revertir únicamente el segundo cambio
plantilla: curso
---

## Explicación

Un savepoint permite deshacer una parte de una transacción sin cancelar la exterior.

## Ejemplo [1] · Revertir únicamente el segundo cambio

```python probar
with engine.begin() as conn:
    conn.execute(update(pedidos).where(pedidos.c.id==101).values(monto=120))
    sp = conn.begin_nested()
    conn.execute(update(pedidos).where(pedidos.c.id==102).values(monto=999))
    sp.rollback()
ver(select(pedidos.c.id,pedidos.c.monto).where(pedidos.c.id.in_([101,102])).order_by(pedidos.c.id))
```

Confirma o revierte el objeto savepoint, no conn.commit().

### Resultado · Ver resultado

```text
('id', 'monto')
[(101, 120), (102, 200)]
```

## Para recordar

Confirma o revierte el objeto savepoint, no conn.commit().
