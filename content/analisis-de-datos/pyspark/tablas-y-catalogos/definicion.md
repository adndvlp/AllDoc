---
titulo: Tablas y catálogos
orden: 10
busqueda:
  - Tablas y catálogos
  - registrar una tabla de práctica
  - tablas y catalogos
plantilla: curso
---

## Explicación

Las tablas registradas en un catálogo tienen nombre, esquema y ubicación o proveedor; las gestionadas y externas difieren en quién controla los datos.

## Ejemplo [1] · Registrar una tabla de práctica

```python
orders.write.mode("overwrite").saveAsTable("alldoc_orders")
print(spark.table("alldoc_orders").count())
```

### Resultado

6 filas en una tabla gestionada por el catálogo de sesión.

## Para recordar

Comprueba qué ocurre al borrar una tabla antes de usar DROP TABLE.

## Nota

Ejecuta únicamente en el entorno local preparado; el nombre es de prueba.
