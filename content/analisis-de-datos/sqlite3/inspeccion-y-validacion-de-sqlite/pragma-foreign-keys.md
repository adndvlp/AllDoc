---
titulo: PRAGMA foreign_keys
orden: 30
busqueda:
  - foreign_keys
  - integridad referencial
plantilla: curso
---

## Explicación

Controla la comprobación de claves foráneas en la conexión.

## Ejemplo [1] · Rechazar un cliente inexistente

```python probar
print(con.execute("PRAGMA foreign_keys").fetchone())
try:
    con.execute("INSERT INTO pedidos VALUES (999, 99, 100, '2026-08-01', 'completado')")
except sqlite3.IntegrityError:
    print("Cliente inexistente")
```

La demo habilita esta comprobación al conectar.

### Resultado

`(1,)`, `Cliente inexistente`.

## Para recordar

Habilita antes de iniciar una transacción.
