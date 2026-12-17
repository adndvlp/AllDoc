---
titulo: close y estado de conexión
orden: 50
busqueda:
  - close y estado de conexión
  - Cerrar explícitamente
  - Conexiones
plantilla: curso
---

## Explicación

`close()` termina la sesión; `closed` y `broken` distinguen una sesión cerrada de una interrumpida.

## Ejemplo [1] · Cerrar explícitamente

```python
c = psycopg.connect(DSN)
print(c.closed, c.broken)
c.close()
print(c.closed)
```

Cerrar sin confirmar revierte cambios pendientes.

### Resultado

`False False`, luego `True`.

## Para recordar

Cerrar sin confirmar revierte cambios pendientes.
