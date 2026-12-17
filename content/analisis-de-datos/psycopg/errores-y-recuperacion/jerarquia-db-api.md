---
titulo: Jerarquía DB-API
orden: 30
busqueda:
  - Jerarquía DB-API
  - Inspeccionar dos relaciones de herencia
  - Errores y recuperación
plantilla: curso
---

## Explicación

`Error` es la base de los errores; `DatabaseError` agrupa `DataError`, `OperationalError`, `IntegrityError`, `InternalError`, `ProgrammingError` y `NotSupportedError`. `InterfaceError` representa errores de interfaz; `Warning` es otra rama.

## Ejemplo [1] · Inspeccionar dos relaciones de herencia

```python
print(issubclass(psycopg.IntegrityError, psycopg.DatabaseError))
print(issubclass(psycopg.InterfaceError, psycopg.Error))
```

Captura la clase más específica que puedas resolver.

### Resultado

`True`, `True`.

## Para recordar

Captura la clase más específica que puedas resolver.
