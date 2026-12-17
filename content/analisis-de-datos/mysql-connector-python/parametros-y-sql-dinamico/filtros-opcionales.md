---
titulo: Filtros opcionales
orden: 80
busqueda:
  - query builder
  - filtros opcionales
plantilla: curso
---

## Explicación

Construye condiciones a partir de reglas conocidas y acumula sus parámetros.

## Ejemplo [1] · Aplicar un filtro si se proporciona

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    pais = "Spain"
    sql = "SELECT name FROM customers WHERE 1=1"
    params = []
    if pais is not None:
        sql += " AND country=%s"
        params.append(pais)
    cur.execute(sql, tuple(params))
    print(cur.fetchall())
```

### Resultado

[('Marta',)].

## Para recordar

Los fragmentos SQL son del programa; los valores son parámetros.
