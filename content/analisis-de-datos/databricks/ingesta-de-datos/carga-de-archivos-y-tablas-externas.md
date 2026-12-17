---
titulo: Carga de archivos y tablas externas
orden: 20
busqueda:
  - upload
  - read_files
  - external table
  - file upload
plantilla: curso
---

## Explicación

Los archivos se pueden cargar en un volumen y leer mediante SQL o Spark. Una tabla externa registra datos en una ubicación autorizada.

## Ejemplo [1] · Leer el CSV preparado

```python
csv_orders=spark.read.option('header',True).schema(spark.table('orders').schema).csv(ruta)
print(csv_orders.count())
```

### Resultado

8 filas si ruta apunta a los CSV de la ficha anterior.

## Para recordar

Un archivo cargado no es automáticamente una tabla.

## Nota

No uses inferencia de esquema para importes de producción.
