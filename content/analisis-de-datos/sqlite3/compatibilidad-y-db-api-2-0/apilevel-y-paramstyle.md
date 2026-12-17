---
titulo: apilevel y paramstyle
orden: 20
busqueda:
  - apilevel
  - paramstyle
  - qmark
plantilla: curso
---

## Explicación

apilevel identifica la versión de DB-API; paramstyle anuncia el estilo de parámetros declarado.

## Ejemplo [1] · Consultar la interfaz

```python probar
print(sqlite3.apilevel, sqlite3.paramstyle)
```

Los valores describen la interfaz Python.

### Resultado

`2.0 qmark`.

## Para recordar

sqlite3 también admite parámetros nombrados.
