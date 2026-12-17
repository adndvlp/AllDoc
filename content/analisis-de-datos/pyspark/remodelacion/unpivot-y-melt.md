---
titulo: Unpivot y melt
orden: 20
busqueda:
  - Unpivot y melt
  - convertir meses en filas
  - remodelacion
plantilla: curso
---

## Explicación

`unpivot()`/`melt()` convierten columnas de medidas compatibles en pares variable/valor conservando identificadores.

## Ejemplo [1] · Convertir meses en filas

```python
d = spark.createDataFrame([(1,100,200)],"id INT, aug INT, sep INT")
d.unpivot("id",["aug","sep"],"month","sales").orderBy("month").show()
```

### Resultado

(1,aug,100),(1,sep,200).

## Para recordar

Los tipos de las medidas deben tener un tipo común.
