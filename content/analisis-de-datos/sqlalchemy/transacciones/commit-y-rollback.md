---
titulo: commit() y rollback()
orden: 30
busqueda:
  - commit() y rollback()
  - Revertir una modificación
plantilla: curso
---

## Explicación

Con connect() puedes confirmar o revertir explícitamente los cambios.

## Ejemplo [1] · Revertir una modificación

```python probar
with engine.connect() as conn:
    conn.execute(update(pedidos).where(pedidos.c.id==101).values(monto=999))
    conn.rollback()
valor(select(pedidos.c.monto).where(pedidos.c.id==101))
```

Salir de connect() sin commit revierte los cambios pendientes.

### Resultado · Ver resultado

100

## Para recordar

Salir de connect() sin commit revierte los cambios pendientes.
