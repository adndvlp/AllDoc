---
titulo: rollback()
orden: 30
busqueda:
  - rollback
  - revertir
plantilla: curso
---

## Explicación

Descarta cambios no confirmados.

## Ejemplo [1] · Revertir una inserción

```python probar
con.autocommit = False
con.execute("INSERT INTO clientes(nombre) VALUES ('Elena')")
con.rollback()
print(con.execute("SELECT COUNT(*) FROM clientes").fetchone())
```

La fila nueva no permanece.

### Resultado

`(4,)`.

## Para recordar

No deshace una transacción ya confirmada.
