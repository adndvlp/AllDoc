---
titulo: Context manager de cursor
orden: 50
busqueda:
  - Context manager de cursor
  - Liberar solo el cursor
  - Cursores y ejecución
plantilla: curso
---

## Explicación

El bloque `with conn.cursor()` cierra el cursor automáticamente al terminar.

## Ejemplo [1] · Liberar solo el cursor

```python
with conn.cursor() as c:
    c.execute("SELECT 1")
print(c.closed, conn.closed)
```

No cierra la conexión ni decide commit o rollback.

### Resultado

`True False`.

## Para recordar

No cierra la conexión ni decide commit o rollback.
