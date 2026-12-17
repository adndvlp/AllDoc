---
titulo: ON CONFLICT
orden: 60
busqueda:
  - ON CONFLICT
  - Actualizar el nombre si el ID ya existe
  - Operaciones SQL y cargas por lotes
plantilla: curso
---

## Explicación

PostgreSQL permite omitir o actualizar una fila ante un conflicto de unicidad.

## Ejemplo [1] · Actualizar el nombre si el ID ya existe

```python
cur.execute("""INSERT INTO clientes VALUES (%s,%s,%s)
ON CONFLICT (id) DO UPDATE SET nombre=EXCLUDED.nombre
RETURNING nombre""", (1,"Ana María","México"))
print(cur.fetchone())
```

La clave de conflicto debe estar respaldada por una restricción o índice válido.

### Resultado

`('Ana María',)`; luego rollback.

## Para recordar

La clave de conflicto debe estar respaldada por una restricción o índice válido.
