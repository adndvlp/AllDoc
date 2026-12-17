---
titulo: QueuePool, NullPool y StaticPool
orden: 20
busqueda:
  - QueuePool, NullPool y StaticPool
  - Crear un motor sin reutilización
plantilla: curso
---

## Explicación

QueuePool limita y reutiliza conexiones; NullPool abre y cierra en cada uso; StaticPool mantiene una conexión.

## Ejemplo [1] · Crear un motor sin reutilización

```python probar
from sqlalchemy.pool import NullPool
e=create_engine("sqlite://",poolclass=NullPool)
print(type(e.pool).__name__)
e.dispose()
```

SQLite en memoria requiere cuidar qué conexión contiene los datos.

### Resultado · Ver resultado

NullPool

## Para recordar

SQLite en memoria requiere cuidar qué conexión contiene los datos.
