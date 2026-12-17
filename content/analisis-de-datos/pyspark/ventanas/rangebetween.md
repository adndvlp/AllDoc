---
titulo: rangeBetween
orden: 100
busqueda:
  - rangeBetween
  - sumar importes cercanos
  - ventanas
plantilla: curso
---

## Explicación

`rangeBetween` usa un rango de valores alrededor de la clave de ordenamiento, no una cantidad fija de filas. Los límites finitos requieren normalmente una sola expresión de orden numérica.

## Ejemplo [1] · Sumar importes cercanos

```python
d=spark.createDataFrame([(100,),(150,),(300,)],"amount INT")
w=Window.orderBy("amount").rangeBetween(-50,0)
d.select("amount",F.sum("amount").over(w).alias("nearby")).orderBy("amount").show()
```

### Resultado

(100,100),(150,250),(300,300).

## Para recordar

Dos filas empatadas pueden tener el mismo marco de valores.
