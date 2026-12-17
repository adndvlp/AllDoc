---
titulo: nextset()
orden: 20
busqueda:
  - nextset
  - result set
plantilla: curso
---

## Explicación

Avanza al siguiente conjunto de resultados; devuelve None cuando no queda otro.

## Ejemplo [1] · Recorrer instrucciones heterogéneas

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    cur.execute("SET @x=5; SELECT @x; SELECT 9")
    while True:
        if cur.with_rows:
            print(cur.fetchall())
        if not cur.nextset():
            break
```

### Resultado

[(5,)] y [(9,)].

## Para recordar

Comprueba with_rows antes de recuperar filas de instrucciones sin resultado.
