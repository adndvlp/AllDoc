---
titulo: ETL y modelado
orden: 10
busqueda:
  - ETL y modelado
  - preparar un resumen de ventas
  - etl y modelado
plantilla: curso
---

## Explicación

ETL extrae, transforma y carga datos; ELT carga primero y transforma en el sistema destino. Spark permite construir ambos flujos.

## Ejemplo [1] · Preparar un resumen de ventas

```python
raw = spark.read.parquet(str(base / "orders.parquet"))
clean = raw.where("amount > 0 AND status = 'completed'")
clean.groupBy("customer_id").agg(F.sum("amount").alias("total")).orderBy("customer_id").show()
```

### Resultado

(1,700),(2,700),(3,900).

## Para recordar

Separa entrada, reglas de limpieza y salida reproducible.
