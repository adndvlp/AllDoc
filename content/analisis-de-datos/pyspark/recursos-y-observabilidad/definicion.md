---
titulo: Recursos y observabilidad
orden: 10
busqueda:
  - Recursos y observabilidad
  - consultar interfaz de ejecución
  - recursos y observabilidad
plantilla: curso
---

## Explicación

Spark UI muestra jobs, stages, tasks, almacenamiento, SQL y executors; los logs completan el diagnóstico.

## Ejemplo [1] · Consultar interfaz de ejecución

```python
orders.count()
print(spark.sparkContext.uiWebUrl)
```

### Resultado

Una URL local si la interfaz está habilitada; abre SQL/Stages para revisar la acción.

## Para recordar

Mide duración, shuffle, spill y distribución antes de aumentar recursos.
