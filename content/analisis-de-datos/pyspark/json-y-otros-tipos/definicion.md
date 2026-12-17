---
titulo: JSON y otros tipos
orden: 10
busqueda:
  - JSON y otros tipos
  - extraer un campo json
  - json y otros tipos
plantilla: curso
---

## Explicación

`from_json` interpreta texto JSON usando un esquema; `to_json` serializa columnas anidadas a texto.

## Ejemplo [1] · Extraer un campo JSON

```python
d = spark.createDataFrame([('{"amount":100}',)],"raw STRING")
d.select(F.from_json("raw","amount INT").getField("amount").alias("amount")).show()
```

### Resultado

100 como entero.

## Para recordar

Leer JSON como texto y como struct son operaciones diferentes.
