---
titulo: Data skew y salting
orden: 50
busqueda:
  - Data skew y salting
  - detectar claves desiguales
  - particiones y shuffle
plantilla: curso
---

## Explicación

Skew ocurre cuando unas claves concentran muchas filas y provocan tareas más lentas. Salting reparte claves calientes y exige una agregación posterior correcta.

## Ejemplo [1] · Detectar claves desiguales

```python
d = spark.createDataFrame([(1,)]*5+[(2,)],"key INT")
d.groupBy("key").count().orderBy(F.desc("count")).show()
```

### Resultado

(1,5),(2,1); es una señal de distribución desigual, no prueba suficiente de cuello de botella.

## Para recordar

Primero mide el sesgo; AQE puede resolver parte del problema sin salting manual.
