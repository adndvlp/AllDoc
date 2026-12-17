---
titulo: Familias de excepciones
orden: 40
busqueda:
  - DatabaseError
  - OperationalError
  - InterfaceError
  - DataError
  - InternalError
  - NotSupportedError
  - PoolError
plantilla: curso
---

## Explicación

DatabaseError agrupa varias excepciones de base de datos; OperationalError, InterfaceError, DataError, InternalError, NotSupportedError y PoolError representan categorías distintas.

## Ejemplo [1] · Consultar la jerarquía

```python
from mysql.connector import errors
print(issubclass(errors.IntegrityError, errors.DatabaseError))
print(issubclass(errors.OperationalError, errors.Error))
print(issubclass(errors.PoolError, errors.Error))
```

### Resultado

True en las tres líneas.

## Para recordar

No todos los fallos de red pertenecen a una única clase; revisa errno y sqlstate.
