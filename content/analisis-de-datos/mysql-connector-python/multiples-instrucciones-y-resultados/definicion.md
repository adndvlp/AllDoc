---
titulo: Múltiples instrucciones y resultados
orden: 10
busqueda:
  - multi statement
  - execute
  - nextset
plantilla: curso
---

## Explicación

Desde Connector/Python 9.2 execute admite scripts SQL con varias instrucciones y el cursor permite recorrer sus resultados.

## Ejemplo [1] · Ejecutar dos consultas

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    cur.execute("SELECT 1; SELECT 2")
    print(cur.fetchall())
    cur.nextset()
    print(cur.fetchall())
    cur.nextset()
```

### Resultado

[(1,)] y [(2,)].

## Para recordar

No uses multi=True en 9.2+. Consume todos los resultados.
