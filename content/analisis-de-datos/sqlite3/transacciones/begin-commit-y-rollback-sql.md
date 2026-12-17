---
titulo: BEGIN, COMMIT y ROLLBACK SQL
orden: 60
busqueda:
  - BEGIN DEFERRED IMMEDIATE EXCLUSIVE
plantilla: curso
---

## Explicación

Con autocommit=True se puede controlar una transacción mediante sentencias SQL.

## Ejemplo [1] · Confirmar una transacción explícita

```python probar
con.execute("BEGIN IMMEDIATE")
con.execute("UPDATE clientes SET pais = 'Spain' WHERE id = 4")
con.execute("COMMIT")
print(con.in_transaction)
```

IMMEDIATE intenta reservar la escritura desde el comienzo.

### Resultado

`False`.

## Para recordar

Para BEGIN manual en este modo usa COMMIT o ROLLBACK SQL.

## Nota

DEFERRED espera hasta acceder a la base; EXCLUSIVE restringe otras lecturas fuera de WAL. En WAL, IMMEDIATE y EXCLUSIVE son equivalentes.
