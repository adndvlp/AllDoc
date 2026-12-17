---
titulo: sql_mode
orden: 30
busqueda:
  - ONLY_FULL_GROUP_BY
  - strict mode
  - sql_mode
plantilla: curso
---

## Explicación

Controla reglas de validación y sintaxis de MySQL para la sesión.

## Ejemplo [1] · Comprobar reglas activas

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    cur.execute("SELECT @@SESSION.sql_mode")
    print(cur.fetchone()[0])
```

### Resultado

Una cadena de modos configurados en el servidor.

## Para recordar

No desactives restricciones para ocultar errores de consultas.
