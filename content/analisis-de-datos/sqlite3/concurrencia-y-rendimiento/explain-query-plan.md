---
titulo: EXPLAIN QUERY PLAN
orden: 20
busqueda:
  - explain
  - scan
  - search
  - query plan
plantilla: curso
---

## Explicación

Muestra una descripción de cómo se accede a las tablas e índices.

## Ejemplo [1] · Comparar el uso de un índice

```python probar
con.execute("CREATE INDEX ix_estado ON pedidos(estado)")
plan = con.execute("EXPLAIN QUERY PLAN SELECT * FROM pedidos WHERE estado = ?", ("cancelado",)).fetchall()
print([r[3] for r in plan])
```

El optimizador elige el plan; no dependas de su formato exacto.

### Resultado

Un plan que normalmente incluye SEARCH pedidos USING INDEX ix_estado.

## Para recordar

SEARCH indica búsqueda restringida; SCAN recorre una fuente.
