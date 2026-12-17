---
titulo: Broadcast, sort-merge y shuffle hash joins
orden: 40
busqueda:
  - broadcast
  - sort merge
  - shuffle hash
  - join strategy
plantilla: curso
---

## Explicación

Broadcast replica un lado pequeño a los executors; sort-merge ordena y combina claves; shuffle hash construye tablas hash por partición. El optimizador elige según estadísticas y condiciones.

## Ejemplo [1] · Sugerir broadcast de una dimensión pequeña

```python
spark.table('orders').join(F.broadcast(spark.table('customers')),'customer_id').explain()
```

### Resultado

Plan con broadcast join si el motor admite el hint para esa unión.

## Para recordar

No fuerces broadcast de una tabla que no cabe en memoria.

## Nota

AQE y el compute pueden modificar el plan efectivo.
