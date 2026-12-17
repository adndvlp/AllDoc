---
titulo: AQE, estadísticas y coste
orden: 40
busqueda:
  - AQE
  - estadísticas y coste
  - consultar aqe y cbo
  - planes y optimizacion
plantilla: curso
---

## Explicación

Adaptive Query Execution modifica decisiones físicas con estadísticas de ejecución; CBO usa estadísticas de tablas. Dynamic partition pruning puede usar resultados de un join para omitir particiones.

## Ejemplo [1] · Consultar AQE y CBO

```python
print(spark.conf.get("spark.sql.adaptive.enabled"))
print(spark.conf.get("spark.sql.cbo.enabled"))
```

### Resultado

true y false en el entorno configurado.

## Para recordar

Mide el plan final y no asumas que el inicial será idéntico.
