---
titulo: Formatos y modos
orden: 20
busqueda:
  - Formatos y modos
  - guardar csv con encabezado
  - escritura de datos
plantilla: curso
---

## Explicación

`append` añade, `overwrite` reemplaza, `ignore` omite si ya existe y `errorifexists` falla si existe. `format`, `option`, `save` configuran el escritor.

## Ejemplo [1] · Guardar CSV con encabezado

```python
p = str(base / "csv_out")
orders.select("order_id").write.format("csv").option("header",True).mode("overwrite").save(p)
print(spark.read.option("header",True).csv(p).count())
```

### Resultado

6 filas; Spark escribe un directorio con archivos part-*, no un único CSV.

## Para recordar

Overwrite puede eliminar datos; limita el alcance al destino correcto.
