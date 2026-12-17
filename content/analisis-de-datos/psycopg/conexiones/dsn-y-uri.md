---
titulo: DSN y URI
orden: 30
busqueda:
  - DSN y URI
  - Construir una configuración sin contraseña literal
  - Conexiones
plantilla: curso
---

## Explicación

Una cadena conninfo puede usar pares `clave=valor` o una URI `postgresql://...`.

## Ejemplo [1] · Construir una configuración sin contraseña literal

```python
from psycopg.conninfo import make_conninfo
print(make_conninfo("", host="localhost", port=5432, dbname="alldoc_psycopg"))
```

Los dos formatos describen cómo conectarse al mismo servidor.

### Resultado

Una cadena con `host=localhost`, `port=5432` y `dbname=alldoc_psycopg`.

## Para recordar

Los dos formatos describen cómo conectarse al mismo servidor.

## Nota

El ejemplo solo construye la cadena; no intenta conectar.
