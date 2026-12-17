---
titulo: fetchall
orden: 40
busqueda:
  - fetchall
  - Recuperar las filas restantes
  - Recuperación de resultados
plantilla: curso
---

## Explicación

Devuelve todas las filas que todavía no se han consumido.

## Ejemplo [1] · Recuperar las filas restantes

```python
cur.execute("SELECT id FROM clientes ORDER BY id")
print(cur.fetchone())
print(cur.fetchall())
```

Después de `fetchone()`, no incluye esa fila.

### Resultado

`(1,)`, luego `[(2,), (3,), (4,)]`.

## Para recordar

Después de `fetchone()`, no incluye esa fila.
