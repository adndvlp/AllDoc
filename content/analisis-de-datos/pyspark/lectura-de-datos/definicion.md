---
titulo: Lectura de datos
orden: 10
busqueda:
  - Lectura de datos
  - leer csv con esquema
  - lectura de datos
plantilla: curso
---

## Explicación

`spark.read` crea un lector batch; el formato y las opciones determinan cómo interpretar archivos o fuentes externas.

## Ejemplo [1] · Leer CSV con esquema

```python
spark.read.option("header", True).schema("id INT, amount INT").csv(str(base / "sample.csv")).show()
```

### Resultado

Filas (1,100) y (2,200).

## Para recordar

La ruta debe ser accesible a los executors.
