---
titulo: COPY entre conexiones
orden: 70
busqueda:
  - COPY entre conexiones
  - Transferir IDs a una tabla temporal de otra sesión
  - COPY e importación masiva
plantilla: curso
---

## Explicación

Un flujo COPY TO de una sesión puede alimentar COPY FROM en otra. Es útil para transferir datos entre bases.

## Ejemplo [1] · Transferir IDs a una tabla temporal de otra sesión

```python
with psycopg.connect(DSN) as origen, psycopg.connect(DSN) as destino:
    destino.execute("CREATE TEMP TABLE traslado (id int)")
    with origen.cursor() as a, destino.cursor() as b:
        with a.copy("COPY (SELECT id FROM clientes ORDER BY id) TO STDOUT") as salida:
            with b.copy("COPY traslado FROM STDIN") as entrada:
                for bloque in salida:
                    entrada.write(bloque)
        print(b.execute("SELECT COUNT(*) FROM traslado").fetchone())
```

El esquema, formato y tipos deben ser compatibles; cada conexión tiene su propia transacción.

### Resultado

`(4,)`.

## Para recordar

El esquema, formato y tipos deben ser compatibles; cada conexión tiene su propia transacción.

## Nota

Para servidores distintos, usar sus DSN y gestionar fallos de ambas sesiones; no existe atomicidad distribuida por defecto.
