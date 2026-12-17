---
titulo: format, option y load
orden: 50
busqueda:
  - format
  - option y load
  - leer texto sin conversión
  - lectura de datos
plantilla: curso
---

## Explicación

`format()` elige la fuente; `option()` añade parámetros y `load()` inicia la construcción de la lectura.

## Ejemplo [1] · Leer texto sin conversión

```python
spark.read.format("text").load(str(base / "sample.csv")).show(truncate=False)
```

### Resultado

Tres líneas: id,amount; 1,100; 2,200.

## Para recordar

`read.format("csv").load(...)` equivale al método csv con opciones equivalentes.
