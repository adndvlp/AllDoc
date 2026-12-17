---
titulo: Logging
orden: 80
busqueda:
  - Logging
  - Configurar diagnósticos del controlador
  - Seguridad y configuración de sesión
plantilla: curso
---

## Explicación

Psycopg utiliza logging de Python para eventos del controlador; el logger `psycopg.pool` permite observar eventos del pool.

## Ejemplo [1] · Configurar diagnósticos del controlador

```python
import logging
logging.basicConfig(level=logging.INFO)
logging.getLogger("psycopg").setLevel(logging.DEBUG)
with psycopg.connect(DSN) as c:
    print(c.execute("SELECT 1").fetchone())
```

No registrar contraseñas ni parámetros sensibles.

### Resultado

`(1,)`; pueden aparecer mensajes diagnósticos dependiendo de la implementación y configuración de logging.

## Para recordar

No registrar contraseñas ni parámetros sensibles.

## Nota

No garantiza un registro completo de cada sentencia SQL.
