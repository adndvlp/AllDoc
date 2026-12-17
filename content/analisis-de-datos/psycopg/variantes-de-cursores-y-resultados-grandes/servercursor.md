---
titulo: ServerCursor
orden: 40
busqueda:
  - ServerCursor
  - Recuperar un lote desde el servidor
  - Variantes de cursores y resultados grandes
plantilla: curso
---

## Explicación

Un cursor nombrado mantiene la consulta en el servidor y recupera filas por partes.

## Ejemplo [1] · Recuperar un lote desde el servidor

```python
with conn.cursor(name="pedidos_lote") as c:
    c.execute("SELECT id FROM pedidos ORDER BY id")
    print(c.fetchmany(2))
    print(c.fetchmany(2))
```

Útil si el conjunto completo no cabe cómodamente en memoria.

### Resultado

`[(101,), (102,)]`, luego `[(103,), (104,)]`.

## Para recordar

Útil si el conjunto completo no cabe cómodamente en memoria.

## Nota

Por defecto necesita una transacción activa y se cierra al finalizarla.
