---
titulo: INSERT y RETURNING
orden: 20
busqueda:
  - INSERT y RETURNING
  - Insertar un cliente y recuperar su ID
  - Operaciones SQL y cargas por lotes
plantilla: curso
---

## Explicación

`INSERT` añade filas; `RETURNING` permite recuperar datos de la fila insertada en la misma instrucción.

## Ejemplo [1] · Insertar un cliente y recuperar su ID

```python
cur.execute("INSERT INTO clientes VALUES (%s,%s,%s) RETURNING id", (9,"Eva",None))
print(cur.fetchone())
```

`execute()` seguido de `fetchone()` solo recupera si SQL devuelve filas.

### Resultado

`(9,)`; el envoltorio revierte la inserción.

## Para recordar

`execute()` seguido de `fetchone()` solo recupera si SQL devuelve filas.
