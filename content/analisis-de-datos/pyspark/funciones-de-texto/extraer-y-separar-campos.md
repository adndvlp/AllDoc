---
titulo: Extraer y separar campos
orden: 50
busqueda:
  - Extraer y separar campos
  - separar un código de sucursal
  - funciones de texto
plantilla: curso
---

## Explicación

`substring` comienza en 1; `split` devuelve un array; regexp_extract devuelve texto del grupo indicado, o cadena vacía si no coincide.

## Ejemplo [1] · Separar un código de sucursal

```python
spark.range(1).select(F.split(F.lit("MX-001"),"-").alias("parts"),F.substring(F.lit("MX-001"),1,2).alias("prefix")).show()
```

### Resultado

parts=[MX,001], prefix=MX.

## Para recordar

Usa delimitadores y patrones compatibles con el dato real.
