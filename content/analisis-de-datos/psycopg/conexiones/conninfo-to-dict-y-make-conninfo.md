---
titulo: conninfo_to_dict y make_conninfo
orden: 80
busqueda:
  - conninfo_to_dict y make_conninfo
  - Cambiar el puerto de una cadena
  - Conexiones
plantilla: curso
---

## Explicación

Estas funciones analizan y ensamblan cadenas de conexión sin abrir una sesión.

## Ejemplo [1] · Cambiar el puerto de una cadena

```python
from psycopg.conninfo import conninfo_to_dict, make_conninfo
cfg = conninfo_to_dict("host=localhost port=5432")
print(conninfo_to_dict(make_conninfo(**(cfg | {"port": 5433}))))
```

Sirven para configurar, no para conectarse.

### Resultado

Un diccionario con `host: localhost` y `port: 5433` (valores de texto).

## Para recordar

Sirven para configurar, no para conectarse.
