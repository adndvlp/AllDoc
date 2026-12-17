---
titulo: Acciones y lectura de RDD
orden: 60
busqueda:
  - Acciones y lectura de RDD
  - leer un archivo pequeño
  - rdd y spark core
plantilla: curso
---

## Explicación

`collect`, `count`, `take`, `first` y `foreach` son acciones; `textFile` construye RDD de líneas.

## Ejemplo [1] · Leer un archivo pequeño

```python
rdd = spark.sparkContext.textFile(str(base / "sample.csv"))
print(rdd.take(2))
```

### Resultado

['id,amount','1,100'].

## Para recordar

No uses collect para archivos grandes ni foreach para devolver resultados al driver.
