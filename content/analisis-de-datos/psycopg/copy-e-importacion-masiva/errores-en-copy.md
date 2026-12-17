---
titulo: Errores en COPY
orden: 90
busqueda:
  - Errores en COPY
  - Revertir una carga con error
  - COPY e importación masiva
plantilla: curso
---

## Explicación

Un fallo durante COPY puede invalidar la transacción. El contexto de copy libera el flujo y la transacción debe revertirse o recuperarse.

## Ejemplo [1] · Revertir una carga con error

```python
cur.execute("CREATE TEMP TABLE carga_error (id int)")
try:
    with cur.copy("COPY carga_error FROM STDIN") as cp:
        cp.write_row(("no es entero",))
except psycopg.Error as exc:
    print(type(exc).__name__)
    conn.rollback()
```

No continuar enviando filas si la carga falló.

### Resultado

`InvalidTextRepresentation`; la creación de la tabla y la carga se revierten.

## Para recordar

No continuar enviando filas si la carga falló.
