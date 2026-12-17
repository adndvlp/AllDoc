---
titulo: pool_size, max_overflow y pool_timeout
orden: 30
busqueda:
  - pool_size, max_overflow y pool_timeout
  - Configurar límites del pool
plantilla: curso
---

## Explicación

Limitan conexiones retenidas, conexiones adicionales y tiempo de espera con QueuePool.

## Ejemplo [1] · Configurar límites del pool

```python probar
from sqlalchemy.pool import QueuePool
e=create_engine("sqlite://",poolclass=QueuePool,pool_size=2,max_overflow=1,pool_timeout=3)
print(e.pool.size(),e.pool.timeout())
e.dispose()
```

No aumentes el pool sin considerar capacidad de la base.

### Resultado · Ver resultado

2 3

## Para recordar

No aumentes el pool sin considerar capacidad de la base.
