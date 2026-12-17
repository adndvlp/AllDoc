---
titulo: Testing con SQLite en memoria y rollback
orden: 60
busqueda:
  - Testing con SQLite en memoria y rollback
  - Validar una operación y revertirla
plantilla: curso
---

## Explicación

Una base aislada y una transacción reversible permiten probar consultas y cambios sin tocar producción.

## Ejemplo [1] · Validar una operación y revertirla

```python probar
with engine.connect() as c:
    tr=c.begin()
    c.execute(update(pedidos).where(pedidos.c.id==101).values(monto=999))
    assert c.execute(select(pedidos.c.monto).where(pedidos.c.id==101)).scalar_one()==999
    tr.rollback()
valor(select(pedidos.c.monto).where(pedidos.c.id==101))
```

SQLite no reproduce todos los comportamientos de PostgreSQL o MySQL; prueba también el motor de destino.

### Resultado · Ver resultado

100

## Para recordar

SQLite no reproduce todos los comportamientos de PostgreSQL o MySQL; prueba también el motor de destino.
