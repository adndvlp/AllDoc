---
titulo: Fechas y horas
orden: 50
busqueda:
  - date datetime strftime julianday unixepoch
plantilla: curso
---

## Explicación

SQLite no tiene un tipo de almacenamiento específico para fechas; usa texto ISO, día juliano o timestamp Unix.

## Ejemplo [1] · Agrupar fechas por mes y medir días

```python probar
print(con.execute("SELECT strftime('%Y-%m', fecha), COUNT(*) FROM pedidos GROUP BY 1 ORDER BY 1").fetchall())
print(con.execute("SELECT julianday('2026-08-03') - julianday('2026-08-01')").fetchone())
print(con.execute("SELECT date('2026-08-01'), datetime('2026-08-01', '+1 day')").fetchone())
```

strftime formatea, julianday convierte a días y date/datetime devuelven texto.

### Resultado

`[('2026-08', 3), ('2026-09', 2)]`; `(2.0,)`; `('2026-08-01', '2026-08-02 00:00:00')`.

## Para recordar

Mantén una representación consistente.
