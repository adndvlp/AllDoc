---
titulo: CROSS JOIN y self join
orden: 50
busqueda:
  - CROSS JOIN y self join
  - combinar dos ids con dos canales
  - join
plantilla: curso
---

## Explicación

`crossJoin` forma el producto cartesiano; un self join une un DataFrame consigo mismo con alias distintos.

## Ejemplo [1] · Combinar dos IDs con dos canales

```python
spark.range(2).crossJoin(spark.createDataFrame([("web",),("store",)],"channel STRING")).orderBy("id","channel").show()
```

### Resultado

(0,store),(0,web),(1,store),(1,web).

## Para recordar

El producto cartesiano puede crecer como N×M.
