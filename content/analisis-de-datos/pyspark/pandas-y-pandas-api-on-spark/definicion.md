---
titulo: Pandas y pandas API on Spark
orden: 10
busqueda:
  - Pandas y pandas API on Spark
  - convertir una muestra
  - pandas y pandas api on spark
plantilla: curso
---

## Explicación

`toPandas()` materializa datos en pandas local; pandas API on Spark ofrece una interfaz similar a pandas sobre ejecución distribuida.

## Ejemplo [1] · Convertir una muestra

```python
pdf = orders.orderBy("order_id").limit(2).select("order_id","amount").toPandas()
print(pdf.to_dict("records"))
```

### Resultado

[{'order_id':101,'amount':500},{'order_id':102,'amount':200}].

## Para recordar

No son equivalentes: pandas local debe caber en memoria del driver.

## Nota

Requiere pandas; Arrow es opcional para esta conversión pero útil si está configurado.
