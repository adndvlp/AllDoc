---
titulo: VACUUM, ANALYZE y PRAGMA optimize
orden: 80
busqueda:
  - vacuum
  - analyze
  - optimize
  - mantenimiento
plantilla: curso
---

## Explicación

VACUUM reconstruye la base; ANALYZE recopila estadísticas; optimize ayuda a mantenerlas cuando es conveniente.

## Ejemplo [1] · Mantener una copia de práctica

```python probar
con.execute("CREATE INDEX ix_estado ON pedidos(estado)")
con.execute("ANALYZE")
con.execute("PRAGMA optimize")
con.execute("VACUUM")
print(con.execute("PRAGMA integrity_check").fetchone())
```

Las operaciones no cambian los registros de negocio.

### Resultado

`('ok',)`.

## Para recordar

VACUUM no se ejecuta dentro de una transacción activa.

## Nota

En archivos grandes, VACUUM puede requerir tiempo y espacio adicional; optimize es preferible para mantenimiento rutinario en SQLite moderno.
