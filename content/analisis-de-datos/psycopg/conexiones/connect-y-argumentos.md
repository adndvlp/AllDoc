---
titulo: connect y argumentos
orden: 20
busqueda:
  - connect y argumentos
  - Conectar a la base configurada
  - Conexiones
plantilla: curso
---

## Explicación

`connect()` recibe una cadena de conexión y/o argumentos de libpq para elegir servidor, base y usuario.

## Ejemplo [1] · Conectar a la base configurada

```python
with psycopg.connect(DSN, connect_timeout=5) as conn:
    print(conn.info.dbname)
```

Los argumentos nombrados sobrescriben los valores equivalentes de la cadena.

### Resultado

Nombre de la base configurada.

## Para recordar

Los argumentos nombrados sobrescriben los valores equivalentes de la cadena.

## Nota

Otros argumentos: `host`, `port`, `dbname`, `user`, `password`; usa valores de tu entorno.
