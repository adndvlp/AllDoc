---
titulo: IntegrityError
orden: 20
busqueda:
  - integrityerror
  - constraint
plantilla: curso
---

## Explicación

Indica violaciones de restricciones como claves primarias, foráneas o CHECK.

## Ejemplo [1] · Detectar clave repetida

```python probar
try:
    con.execute("INSERT INTO clientes(id, nombre) VALUES (1, 'Otra')")
except sqlite3.IntegrityError as exc:
    print(type(exc).__name__)
```

La fila original permanece.

### Resultado

`IntegrityError`.

## Para recordar

No ignores restricciones fallidas.
