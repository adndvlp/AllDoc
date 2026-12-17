---
titulo: partitionBy, bucketing y sorting
orden: 40
busqueda:
  - partitionBy
  - bucketing y sorting
  - separar archivos por estado
  - escritura de datos
plantilla: curso
---

## Explicación

`write.partitionBy` organiza archivos en directorios según valores; bucketBy distribuye en cubetas por hash y sortBy ordena dentro de cubetas en tablas compatibles.

## Ejemplo [1] · Separar archivos por estado

```python
p = base / "by_status"
orders.write.mode("overwrite").partitionBy("status").parquet(str(p))
print(sorted(x.name for x in p.glob("status=*")))
```

### Resultado

['status=cancelled','status=completed'].

## Para recordar

No confundas particiones de archivos, de ejecución y de ventanas.
