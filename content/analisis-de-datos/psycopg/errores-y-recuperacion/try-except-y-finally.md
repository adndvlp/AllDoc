---
titulo: try, except y finally
orden: 20
busqueda:
  - try, except y finally
  - Cerrar la conexión incluso si falla una consulta
  - Errores y recuperación
plantilla: curso
---

## Explicación

`try` delimita operaciones que pueden fallar; `except` trata excepciones concretas; `finally` ejecuta la limpieza.

## Ejemplo [1] · Cerrar la conexión incluso si falla una consulta

```python
c = psycopg.connect(DSN)
try:
    c.execute("SELECT * FROM tabla_que_no_existe")
except psycopg.errors.UndefinedTable:
    print("Tabla inexistente")
finally:
    c.close()
```

No ocultar errores con except vacío.

### Resultado

`Tabla inexistente`; la sesión queda cerrada.

## Para recordar

No ocultar errores con except vacío.
