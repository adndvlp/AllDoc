---
titulo: Lotes atómicos
orden: 100
busqueda:
  - executemany rollback
  - carga atómica
plantilla: curso
---

## Explicación

executemany puede dejar cambios parciales si no hay una transacción apropiada.

## Ejemplo [1] · Revertir una carga con duplicado

```python probar
con.autocommit = False
try:
    with con:
        con.executemany("INSERT INTO clientes(id, nombre) VALUES (?, ?)", [(5, "Elena"), (1, "Otro")])
except sqlite3.IntegrityError:
    print(con.execute("SELECT COUNT(*) FROM clientes").fetchone())
```

El segundo INSERT falla y el primero también se revierte.

### Resultado

`(4,)`.

## Para recordar

Agrupa todo el lote en una transacción.
