---
titulo: rownumber
orden: 80
busqueda:
  - rownumber
  - Inspeccionar el avance
  - Recuperación de resultados
plantilla: curso
---

## Explicación

Indica la posición actual en el resultado cuando el cursor puede determinarla.

## Ejemplo [1] · Inspeccionar el avance

```python
cur.execute("SELECT id FROM clientes ORDER BY id")
print(cur.rownumber)
cur.fetchone()
print(cur.rownumber)
```

La posición es cero antes de recuperar la primera fila.

### Resultado

`0`, luego `1`.

## Para recordar

La posición es cero antes de recuperar la primera fila.
