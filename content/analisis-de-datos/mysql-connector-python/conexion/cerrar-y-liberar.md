---
titulo: Cerrar y liberar
orden: 60
busqueda:
  - close
  - disconnect
  - recursos
plantilla: curso
---

## Explicación

close() o disconnect() terminan una conexión normal. Cierra el cursor antes.

## Ejemplo [1] · Cerrar explícitamente

```python
cnx = abrir()
cur = cnx.cursor()
try:
    cur.execute("SELECT 1")
    print(cur.fetchall())
finally:
    cur.close()
    cnx.close()
```

### Resultado

[(1,)] y recursos liberados.

## Para recordar

Cerrar no confirma escrituras pendientes.
