---
titulo: Autobegin y begin()
orden: 20
busqueda:
  - Autobegin y begin()
  - Inspeccionar el inicio automático
plantilla: curso
---

## Explicación

La primera ejecución activa autobegin. begin() permite delimitar explícitamente una transacción antes de ejecutar.

## Ejemplo [1] · Inspeccionar el inicio automático

```python probar
with engine.connect() as conn:
    print(conn.in_transaction())
    conn.execute(text("SELECT 1"))
    print(conn.in_transaction(), conn.get_transaction() is not None)
```

No llames begin() si ya existe una transacción activa.

### Resultado · Ver resultado

```text
False
True True
```

## Para recordar

No llames begin() si ya existe una transacción activa.
