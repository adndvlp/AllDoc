---
titulo: fetchsets() y map_results
orden: 30
busqueda:
  - fetchsets
  - map_results
  - statement
plantilla: curso
---

## Explicación

fetchsets entrega pares de instrucción y filas; map_results=True vincula cada resultado a su instrucción.

## Ejemplo [1] · Identificar cada SELECT

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    cur.execute("SELECT 1; SELECT 2", map_results=True)
    for sentencia, filas in cur.fetchsets():
        print(filas)
```

### Resultado

[(1,)] y [(2,)].

## Para recordar

Sin mapeo no asumas que statement cambia entre resultados.
