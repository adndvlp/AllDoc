---
titulo: errno, msg y sqlstate
orden: 50
busqueda:
  - errno
  - msg
  - sqlstate
  - errorcode
plantilla: curso
---

## Explicación

Una excepción puede incluir código numérico, mensaje y estado SQL.

## Ejemplo [1] · Reconocer una tabla inexistente

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    from mysql.connector import errorcode
    try:
        cur.execute("SELECT * FROM tabla_que_no_existe")
    except mysql.connector.Error as exc:
        print(exc.errno == errorcode.ER_NO_SUCH_TABLE, exc.sqlstate)
```

### Resultado

True 42S02.

## Para recordar

Clasifica por código, no por texto traducido.
