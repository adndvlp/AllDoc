---
titulo: Aislamiento y AUTOCOMMIT
orden: 60
busqueda:
  - Aislamiento y AUTOCOMMIT
  - Consultar aislamiento SQLite
plantilla: curso
---

## Explicación

El aislamiento controla la visibilidad de cambios concurrentes; AUTOCOMMIT es una opción DBAPI separada del autobegin lógico.

## Ejemplo [1] · Consultar aislamiento SQLite

```python probar
with engine.connect() as conn:
    print(conn.get_isolation_level())
```

Los niveles disponibles dependen del motor. Configúralos antes de iniciar la transacción.

### Resultado · Ver resultado

SERIALIZABLE

## Para recordar

Los niveles disponibles dependen del motor. Configúralos antes de iniciar la transacción.

## Nota

PostgreSQL y MySQL ofrecen, entre otros, READ COMMITTED y REPEATABLE READ; SQLite tiene otras reglas. No supongas que todos ofrecen los mismos niveles.
