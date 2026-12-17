---
titulo: Memoria, cores y asignación dinámica
orden: 20
busqueda:
  - Memoria
  - cores y asignación dinámica
  - consultar configuración de inicio
  - recursos y observabilidad
plantilla: curso
---

## Explicación

Driver memory y executor memory controlan recursos distintos; cores determinan concurrencia de tasks; memory overhead contempla memoria externa al heap; dynamic allocation ajusta executors si el cluster lo permite.

## Ejemplo [1] · Consultar configuración de inicio

```python
print(spark.sparkContext.getConf().get("spark.master"))
print(spark.sparkContext.getConf().get("spark.executor.memory","no definida"))
```

### Resultado

local[2] y no definida salvo configuración externa.

## Para recordar

Más memoria no arregla siempre skew o un collect gigante.

## Nota

En cluster configura recursos antes de lanzar la aplicación mediante spark-submit o plataforma.
