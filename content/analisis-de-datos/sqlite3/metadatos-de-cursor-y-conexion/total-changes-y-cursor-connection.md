---
titulo: total_changes y cursor.connection
orden: 50
busqueda:
  - total_changes
  - cursor.connection
plantilla: curso
---

## Explicación

`total_changes` acumula cambios desde que se abrió la conexión; `cursor.connection` devuelve su conexión.

## Ejemplo [1] · Medir cambios de una escritura

```python probar
antes = con.total_changes
cur = con.execute("UPDATE clientes SET pais = 'Spain' WHERE id = 4")
print(con.total_changes - antes, cur.connection is con)
```

El contador no representa necesariamente cambios confirmados.

### Resultado

`1 True`.

## Para recordar

Mide el incremento si necesitas cambios de una operación.
