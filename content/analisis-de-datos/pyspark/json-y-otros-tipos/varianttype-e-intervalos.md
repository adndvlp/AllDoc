---
titulo: VariantType e intervalos
orden: 30
busqueda:
  - VariantType e intervalos
  - parsear json como variant
  - json y otros tipos
plantilla: curso
---

## Explicación

VariantType representa valores semiestructurados de esquema variable en Spark 4.x; los tipos de intervalo representan duraciones de calendario o tiempo.

## Ejemplo [1] · Parsear JSON como variant

```python
spark.range(1).select(F.parse_json(F.lit('{"amount":100}')).alias("v")).printSchema()
```

### Resultado

v de tipo variant.

## Para recordar

Variant no sustituye la validación de campos que exige el negocio.
