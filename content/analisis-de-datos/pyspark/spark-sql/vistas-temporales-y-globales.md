---
titulo: Vistas temporales y globales
orden: 20
busqueda:
  - Vistas temporales y globales
  - registrar vista global
  - spark sql
plantilla: curso
---

## Explicación

`createOrReplaceTempView()` registra un nombre en la sesión; `createOrReplaceGlobalTempView()` comparte una vista dentro de la aplicación usando global_temp.

## Ejemplo [1] · Registrar vista global

```python
orders.createOrReplaceGlobalTempView("orders_demo")
spark.sql("SELECT COUNT(*) FROM global_temp.orders_demo").show()
```

### Resultado

6\.

## Para recordar

Una vista temporal no escribe datos persistentes.
