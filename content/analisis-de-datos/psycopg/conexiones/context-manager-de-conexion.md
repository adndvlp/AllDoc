---
titulo: Context manager de conexión
orden: 60
busqueda:
  - Context manager de conexión
  - Cerrar automáticamente
  - Conexiones
plantilla: curso
---

## Explicación

`with psycopg.connect(...)` confirma al salir normalmente, revierte al salir por excepción y cierra la conexión.

## Ejemplo [1] · Cerrar automáticamente

```python
with psycopg.connect(DSN) as c:
    print(c.closed)
print(c.closed)
```

La sangría delimita el ciclo de vida de la sesión.

### Resultado

`False`, luego `True`.

## Para recordar

La sangría delimita el ciclo de vida de la sesión.
