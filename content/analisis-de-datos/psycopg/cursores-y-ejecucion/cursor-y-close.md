---
titulo: cursor y close
orden: 20
busqueda:
  - cursor y close
  - Comprobar el ciclo de vida
  - Cursores y ejecución
plantilla: curso
---

## Explicación

`conn.cursor()` crea un cursor; `close()` libera sus recursos sin cerrar la conexión.

## Ejemplo [1] · Comprobar el ciclo de vida

```python
c = conn.cursor()
c.close()
print(c.closed, conn.closed)
```

Cerrar el cursor no confirma ni revierte una transacción.

### Resultado

`True False`.

## Para recordar

Cerrar el cursor no confirma ni revierte una transacción.
