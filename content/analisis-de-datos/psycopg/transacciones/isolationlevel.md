---
titulo: IsolationLevel
orden: 80
busqueda:
  - IsolationLevel
  - Configurar una lectura repetible
  - Transacciones
plantilla: curso
---

## Explicación

El nivel de aislamiento determina qué cambios de otras transacciones pueden observarse. PostgreSQL implementa READ COMMITTED, REPEATABLE READ y SERIALIZABLE (READ UNCOMMITTED se comporta como READ COMMITTED).

## Ejemplo [1] · Configurar una lectura repetible

```python
from psycopg import IsolationLevel
with psycopg.connect(DSN) as c:
    c.isolation_level = IsolationLevel.REPEATABLE_READ
    print(c.execute("SHOW transaction_isolation").fetchone())
```

Configurar antes de iniciar la transacción.

### Resultado

`('repeatable read',)`.

## Para recordar

Configurar antes de iniciar la transacción.
