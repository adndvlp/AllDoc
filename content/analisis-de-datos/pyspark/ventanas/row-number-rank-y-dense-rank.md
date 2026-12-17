---
titulo: ROW_NUMBER, RANK y DENSE_RANK
orden: 30
busqueda:
  - ROW_NUMBER
  - RANK y DENSE_RANK
  - comparar rankings con empate
  - ventanas
plantilla: curso
---

## Explicación

row_number numera filas; rank comparte rango con empates y salta puestos; dense_rank no salta puestos.

## Ejemplo [1] · Comparar rankings con empate

```python
d = spark.createDataFrame([(1,100),(2,90),(3,90),(4,80)],"id INT, score INT")
w = Window.orderBy(F.desc("score"))
d.select("id",F.rank().over(w).alias("r"),F.dense_rank().over(w).alias("dr"),F.row_number().over(Window.orderBy(F.desc("score"),"id")).alias("rn")).orderBy("id").show()
```

### Resultado

r=1,2,2,4; dr=1,2,2,3; rn=1,2,3,4.

## Para recordar

Para row_number, añade desempate si necesitas un resultado reproducible; para rank no rompas los empates de negocio.
