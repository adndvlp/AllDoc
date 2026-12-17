---
titulo: cached_statements
orden: 70
busqueda:
  - cached_statements
  - caché SQL
plantilla: curso
---

## Explicación

Configura cuántas sentencias preparadas puede conservar la conexión para reutilizarlas.

## Ejemplo [1] · Repetir la misma plantilla

```python probar
with closing(sqlite3.connect(":memory:", cached_statements=64)) as db:
    for n in (1, 2):
        print(db.execute("SELECT ? * 2", (n,)).fetchone())
```

El texto SQL es idéntico; solo cambia el parámetro.

### Resultado

`(2,)`, `(4,)`.

## Para recordar

Reutiliza consultas parametrizadas en vez de generar SQL distinto por cada valor.
