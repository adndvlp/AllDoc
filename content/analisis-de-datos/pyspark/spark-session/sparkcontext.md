---
titulo: SparkContext
orden: 20
busqueda:
  - SparkContext
  - obtener el contexto
  - spark session
plantilla: curso
---

## Explicación

`SparkContext` comunica el driver con Spark Core y permite trabajar con RDDs en Spark clásico.

## Ejemplo [1] · Obtener el contexto

```python
sc = spark.sparkContext
print(sc.master)
```

### Resultado

`local[2]`.

## Para recordar

Se obtiene de la sesión; no crees otro contexto activo.

## Nota

Spark Connect no expone SparkContext.
