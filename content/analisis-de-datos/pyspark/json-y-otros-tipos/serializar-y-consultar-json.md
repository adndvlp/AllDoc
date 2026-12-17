---
titulo: Serializar y consultar JSON
orden: 50
busqueda:
  - Serializar y consultar JSON
  - serializar una persona
  - json y otros tipos
plantilla: curso
---

## Explicación

`to_json` serializa un struct, map o array; `schema_of_json` devuelve un esquema DDL a partir de JSON literal.

## Ejemplo [1] · Serializar una persona

```python
nested.where("id = 1").select(F.to_json("person").alias("json")).show(truncate=False)
```

### Resultado

Un objeto JSON con id=1 y name=Ana.

## Para recordar

El esquema inferido de una única muestra puede omitir campos presentes en otros registros.
