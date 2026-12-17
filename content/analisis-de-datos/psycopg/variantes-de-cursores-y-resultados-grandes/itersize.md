---
titulo: itersize
orden: 50
busqueda:
  - itersize
  - Iterar con lotes pequeños
  - Variantes de cursores y resultados grandes
plantilla: curso
---

## Explicación

En un ServerCursor, `itersize` fija cuántas filas se recuperan del servidor por lote al iterar.

## Ejemplo [1] · Iterar con lotes pequeños

```python
with conn.cursor(name="lote2") as c:
    c.itersize = 2
    c.execute("SELECT id FROM pedidos ORDER BY id")
    print([fila[0] for fila in c])
```

No es el mismo atributo que arraysize.

### Resultado

`[101, 102, 103, 104, 105]`; recuperados en lotes de hasta dos durante la iteración.

## Para recordar

No es el mismo atributo que arraysize.
