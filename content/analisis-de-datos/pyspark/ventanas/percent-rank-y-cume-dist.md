---
titulo: percent_rank y cume_dist
orden: 110
busqueda:
  - percent_rank y cume_dist
  - comparar posiciones relativas
  - ventanas
plantilla: curso
---

## Explicación

percent_rank calcula (rank−1)/(n−1), con 0 para una única fila; cume_dist cuenta filas hasta el valor actual inclusive y divide por n.

## Ejemplo [1] · Comparar posiciones relativas

```python
d=spark.createDataFrame([(10,),(20,),(30,)],"amount INT")
w=Window.orderBy("amount")
d.select("amount",F.percent_rank().over(w).alias("pr"),F.cume_dist().over(w).alias("cd")).orderBy("amount").show()
```

### Resultado

10: 0,1/3; 20: 0.5,2/3; 30: 1,1.

## Para recordar

Los empates comparten resultados; cume_dist incluye a todos los empatados.
