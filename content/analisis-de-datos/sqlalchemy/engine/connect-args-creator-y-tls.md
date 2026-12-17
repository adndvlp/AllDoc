---
titulo: connect_args, creator y TLS
orden: 60
busqueda:
  - connect_args, creator y TLS
  - Ajustar timeout de SQLite
plantilla: curso
---

## Explicación

connect_args pasa argumentos al driver; creator puede suministrar una conexión DBAPI personalizada. TLS depende del driver.

## Ejemplo [1] · Ajustar timeout de SQLite

```python probar
e = create_engine("sqlite://", connect_args={"timeout": 10})
with e.connect() as conn:
    print(conn.exec_driver_sql("PRAGMA busy_timeout").scalar())
e.dispose()
```

Consulta los argumentos del driver, no hay un SSL universal.

### Resultado · Ver resultado

10000

## Para recordar

Consulta los argumentos del driver, no hay un SSL universal.
