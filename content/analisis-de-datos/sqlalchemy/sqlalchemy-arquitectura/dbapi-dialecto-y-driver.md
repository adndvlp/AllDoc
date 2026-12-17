---
titulo: DBAPI, dialecto y driver
orden: 40
busqueda:
  - DBAPI, dialecto y driver
  - Identificar SQLite y su controlador
plantilla: curso
---

## Explicación

DBAPI es la interfaz del controlador Python; el dialecto adapta SQL y tipos al motor.

## Ejemplo [1] · Identificar SQLite y su controlador

```python probar
print(engine.dialect.name, engine.dialect.driver)
```

El driver transporta; el dialecto adapta.

### Resultado · Ver resultado

sqlite pysqlite

## Para recordar

El driver transporta; el dialecto adapta.
