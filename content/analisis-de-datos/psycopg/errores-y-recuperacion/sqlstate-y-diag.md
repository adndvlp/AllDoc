---
titulo: SQLSTATE y diag
orden: 70
busqueda:
  - SQLSTATE y diag
  - Identificar una violación de unicidad
  - Errores y recuperación
plantilla: curso
---

## Explicación

`sqlstate` identifica el error con un código estable; `diag` expone campos como mensaje, tabla o restricción cuando el servidor los proporciona.

## Ejemplo [1] · Identificar una violación de unicidad

```python
try:
    cur.execute("INSERT INTO clientes VALUES (1,'Otra Ana',NULL)")
except psycopg.Error as exc:
    print(exc.sqlstate, exc.diag.constraint_name)
    conn.rollback()
```

No depender del texto traducido del error.

### Resultado

`23505 clientes_pkey`.

## Para recordar

No depender del texto traducido del error.

## Nota

Algunos errores locales no tienen sqlstate ni diagnóstico del servidor.
