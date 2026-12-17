---
titulo: Jerarquía DB-API
orden: 50
busqueda:
  - DatabaseError DataError InternalError InterfaceError NotSupportedError Warning
plantilla: curso
---

## Explicación

DatabaseError agrupa DataError, OperationalError, IntegrityError, InternalError, ProgrammingError y NotSupportedError; InterfaceError deriva de Error.

## Ejemplo [1] · Comprobar la jerarquía

```python probar
print(issubclass(sqlite3.IntegrityError, sqlite3.DatabaseError))
print(issubclass(sqlite3.InterfaceError, sqlite3.Error))
print(issubclass(sqlite3.Warning, sqlite3.Error))
```

DataError se refiere a datos problemáticos, InternalError a fallos internos, InterfaceError a la interfaz, NotSupportedError a características no soportadas. Warning es una clase separada.

### Resultado

`True`, `True`, `False`.

## Para recordar

Usa clases de error en vez de comparar mensajes.
