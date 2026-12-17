---
titulo: get_json_object y schema_of_json
orden: 20
busqueda:
  - get_json_object y schema_of_json
  - consultar ruta de json
  - json y otros tipos
plantilla: curso
---

## Explicación

get_json_object extrae una ruta JSON como texto; schema_of_json infiere un esquema a partir de una muestra literal.

## Ejemplo [1] · Consultar ruta de JSON

```python
spark.range(1).select(F.get_json_object(F.lit('{"a":{"b":2}}'),"$.a.b").alias("b")).show()
```

### Resultado

2 como texto.

## Para recordar

Para datos de producción, valida un esquema representativo.
