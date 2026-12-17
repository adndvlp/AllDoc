---
titulo: when y otherwise
orden: 50
busqueda:
  - when y otherwise
  - clasificar pedidos
  - nulos y condicionales
plantilla: curso
---

## Explicación

`when()` encadena condiciones como CASE WHEN; `otherwise()` define el valor si ninguna se cumple.

## Ejemplo [1] · Clasificar pedidos

```python
orders.select("order_id", F.when(F.col("amount") >= 500,"high").otherwise("low").alias("segment")).orderBy("order_id").show()
```

### Resultado

101 high, 102 low, 103 high, 104 low, 105 low, 106 high.

## Para recordar

Las condiciones se evalúan en el orden escrito; sin otherwise el resto queda NULL.
