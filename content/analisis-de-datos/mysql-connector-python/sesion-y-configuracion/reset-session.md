---
titulo: reset_session()
orden: 70
busqueda:
  - reset_session
  - cmd_reset_connection
plantilla: curso
---

## Explicación

Restablece el estado de una sesión sin que la aplicación tenga que abrir otra conexión.

## Ejemplo [1] · Eliminar una variable de sesión

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    cur.execute("SET @canal='web'")
    cnx.reset_session()
    cur.execute("SELECT @canal")
    print(cur.fetchall())
```

### Resultado

[(None,)].

## Para recordar

No lo uses mientras necesitas una transacción, variable o tabla temporal.
