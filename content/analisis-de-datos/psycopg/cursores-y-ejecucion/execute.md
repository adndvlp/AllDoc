---
titulo: execute
orden: 30
busqueda:
  - execute
  - Consultar los clientes por ID
  - Cursores y ejecución
plantilla: curso
---

## Explicación

`execute()` envía una consulta y devuelve el propio cursor. En el cursor ordinario, el resultado queda disponible para recuperarlo.

## Ejemplo [1] · Consultar los clientes por ID

```python
cur.execute("SELECT id FROM clientes ORDER BY id")
print(cur.fetchall())
```

Ejecutar no es lo mismo que recuperar filas.

### Resultado

`[(1,), (2,), (3,), (4,)]`.

## Para recordar

Ejecutar no es lo mismo que recuperar filas.
