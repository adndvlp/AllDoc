---
titulo: Struct y withField
orden: 40
busqueda:
  - Struct y withField
  - añadir campo a persona
  - datos anidados
plantilla: curso
---

## Explicación

`struct()` crea un registro; `Column.withField()` añade o sustituye un campo interno.

## Ejemplo [1] · Añadir campo a persona

```python
nested.select(F.col("person").withField("active",F.lit(True)).alias("person")).printSchema()
```

### Resultado

person contiene id, name y active boolean.

## Para recordar

Los campos de un struct tienen nombres y tipos independientes.
