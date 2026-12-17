---
titulo: fetchall()
orden: 40
busqueda:
  - fetchall
  - todas las filas
plantilla: curso
---

## Explicación

Recupera todas las filas que quedan, no las ya consumidas.

## Ejemplo [1] · Leer lo que queda

```python probar
cur = con.execute("SELECT id FROM clientes ORDER BY id")
print(cur.fetchone())
print(cur.fetchall())
```

La primera fila ya fue consumida.

### Resultado

`(1,)` y `[(2,), (3,), (4,)]`.

## Para recordar

Devuelve una lista de filas.
