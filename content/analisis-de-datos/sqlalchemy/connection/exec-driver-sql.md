---
titulo: exec_driver_sql()
orden: 40
busqueda:
  - exec_driver_sql()
  - Usar un placeholder SQLite
plantilla: curso
---

## Explicación

Envía SQL directamente al driver, sin la compilación habitual de expresiones.

## Ejemplo [1] · Usar un placeholder SQLite

```python probar
with engine.connect() as conn:
    print(conn.exec_driver_sql("SELECT nombre FROM clientes WHERE id = ?", (2,)).scalar_one())
```

Los placeholders dependen del DBAPI.

### Resultado · Ver resultado

Luis

## Para recordar

Los placeholders dependen del DBAPI.
