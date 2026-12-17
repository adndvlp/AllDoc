---
titulo: ROWS y RANGE
orden: 50
busqueda:
  - ROWS y RANGE
  - calcular acumulado fila por fila
  - ventanas
plantilla: curso
---

## Explicación

`rowsBetween()` usa posiciones físicas relativas; `rangeBetween()` usa valores de la expresión de ordenamiento.

## Ejemplo [1] · Calcular acumulado fila por fila

```python
w = Window.orderBy("order_date","order_id").rowsBetween(Window.unboundedPreceding,Window.currentRow)
orders.select("order_id",F.sum("amount").over(w).alias("running")).orderBy("order_date","order_id").show()
```

### Resultado

101=500,102=700,103=1400,104=1500,105=1800,106=2600.

## Para recordar

Con orden y agregación, el marco predeterminado suele ser RANGE hasta la fila actual; empates pueden compartir acumulado.

## Nota

El orden cronológico usa el ID ascendente para desempatar.
