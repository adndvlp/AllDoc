---
titulo: Parameter markers e IDENTIFIER
orden: 50
busqueda:
  - :param
  - "?"
  - IDENTIFIER
  - parameter binding
plantilla: curso
---

## Explicación

Los parameter markers enlazan valores; IDENTIFIER convierte una expresión permitida en un identificador SQL, por ejemplo el nombre de una tabla.

## Ejemplo [1] · Seleccionar una tabla y filtrar un monto

```python
q='SELECT COUNT(*) AS n FROM IDENTIFIER(:tabla) WHERE amount >= :monto'
print(spark.sql(q,args={'tabla':'orders','monto':200}).first()['n'])
```

El parámetro tabla identifica el objeto; monto se enlaza como valor, sin construir SQL mediante concatenación.

### Resultado

2\.

## Para recordar

Un nombre de tabla no se usa como un valor literal normal.

## Nota

Requiere entorno compatible con IDENTIFIER y parámetros nombrados.
