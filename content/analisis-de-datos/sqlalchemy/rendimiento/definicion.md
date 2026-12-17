---
titulo: Rendimiento, eventos y extensiones
orden: 10
busqueda:
  - Definición
  - Consultar un plan SQLite
plantilla: curso
---

## Explicación

El rendimiento depende del SQL, índices, volumen de datos, driver y modo de carga. Mide antes de cambiar la arquitectura.

## Ejemplo [1] · Consultar un plan SQLite

```python probar
with engine.connect() as c:
    print(c.exec_driver_sql("EXPLAIN QUERY PLAN SELECT * FROM clientes WHERE id=1").all())
```

Optimiza consultas y evita traer columnas o filas innecesarias.

### Resultado · Ver resultado

[(2, 0, 0, 'SEARCH clientes USING INTEGER PRIMARY KEY (rowid=?)')]

## Para recordar

Optimiza consultas y evita traer columnas o filas innecesarias.

## Nota

El texto exacto del plan depende de SQLite y sus estadísticas.
