---
titulo: join, union y unionByName
orden: 90
busqueda:
  - join
  - left
  - inner
  - unionByName
plantilla: curso
---

## Explicación

join une filas por condición; union combina por posición y conserva duplicados; unionByName alinea por nombre de columna.

## Ejemplo [1] · Relacionar pedidos con nombres

```python
(spark.table('orders').join(spark.table('customers'),'customer_id','inner')
 .select('order_id','name').orderBy('order_id').show(2))
```

### Resultado

(101,Ana), (102,Ana).

## Para recordar

Comprueba claves duplicadas y nombres de columnas.
