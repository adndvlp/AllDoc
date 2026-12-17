---
titulo: unionByName
orden: 20
busqueda:
  - unionByName
  - combinar tablas con columnas invertidas
  - operaciones de conjuntos
plantilla: curso
---

## Explicación

`unionByName()` alinea columnas por nombre en lugar de posición; allowMissingColumns completa campos ausentes con NULL.

## Ejemplo [1] · Combinar tablas con columnas invertidas

```python
a = spark.createDataFrame([(1,"MX")],"id INT, country STRING")
b = spark.createDataFrame([("ES",2)],"country STRING, id INT")
a.unionByName(b).orderBy("id").show()
```

### Resultado

(1,MX),(2,ES).

## Para recordar

No uses union por posición si los esquemas están reordenados.
