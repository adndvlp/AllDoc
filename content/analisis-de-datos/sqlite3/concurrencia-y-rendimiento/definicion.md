---
titulo: Concurrencia y rendimiento
orden: 10
busqueda:
  - concurrencia
  - bloqueo
  - optimización
plantilla: curso
---

## Explicación

SQLite permite múltiples lectores pero serializa las escrituras; el rendimiento depende también de índices, transacciones y tamaño de resultados.

## Ejemplo [1] · Comprobar el plan de una búsqueda

```python probar
print(con.execute("EXPLAIN QUERY PLAN SELECT * FROM clientes WHERE id = 1").fetchall()[0][3])
```

El texto exacto del plan depende de la versión de SQLite.

### Resultado

Una descripción de búsqueda por INTEGER PRIMARY KEY.

## Para recordar

Mantén transacciones de escritura breves.
