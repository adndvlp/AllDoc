---
titulo: selectExpr y expr
orden: 30
busqueda:
  - selectExpr y expr
  - calcular un importe
  - seleccionar y modificar columnas
plantilla: curso
---

## Explicación

Estas interfaces interpretan expresiones de Spark SQL dentro del DataFrame API.

## Ejemplo [1] · Calcular un importe

```python
orders.selectExpr("order_id", "amount * 2 AS double").orderBy("order_id").show(1)
```

### Resultado

101,1000.

## Para recordar

Útiles si ya sabes SQL; no interpolar texto no confiable.
