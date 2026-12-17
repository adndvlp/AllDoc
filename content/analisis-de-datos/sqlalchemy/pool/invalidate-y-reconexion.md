---
titulo: invalidate() y reconexión
orden: 50
busqueda:
  - invalidate() y reconexión
  - Invalidar una conexión de prueba
plantilla: curso
---

## Explicación

invalidate() descarta la conexión DBAPI subyacente. Si existe una transacción pendiente, revierte antes de reconectar.

## Ejemplo [1] · Invalidar una conexión de prueba

```python probar
e=create_engine("sqlite://")
with e.connect() as c:
    c.execute(text("SELECT 1"))
    c.invalidate()
    c.rollback()
    print(c.execute(text("SELECT 1")).scalar_one())
e.dispose()
```

Una reconexión no recupera cambios no confirmados.

### Resultado · Ver resultado

1

## Para recordar

Una reconexión no recupera cambios no confirmados.
