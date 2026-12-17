---
titulo: read_only y deferrable
orden: 90
busqueda:
  - read_only y deferrable
  - Configurar una transacción analítica de solo lectura
  - Transacciones
plantilla: curso
---

## Explicación

`read_only` protege una transacción de escrituras normales; `deferrable` permite esperar una instantánea segura en SERIALIZABLE READ ONLY.

## Ejemplo [1] · Configurar una transacción analítica de solo lectura

```python
from psycopg import IsolationLevel
with psycopg.connect(DSN) as c:
    c.isolation_level = IsolationLevel.SERIALIZABLE
    c.read_only = True
    c.deferrable = True
    print(c.execute("SHOW transaction_read_only").fetchone())
```

Son características de transacción, no permisos permanentes.

### Resultado

`('on',)`.

## Para recordar

Son características de transacción, no permisos permanentes.

## Nota

El efecto de deferrable se aplica en transacciones SERIALIZABLE READ ONLY.
