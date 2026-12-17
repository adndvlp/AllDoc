---
titulo: Rendimiento y costos
orden: 10
busqueda:
  - Rendimiento y costos
  - Examinar un plan (PostgreSQL después de build)
plantilla: curso
---

## Explicación

El costo de un proyecto depende del SQL ejecutado, volumen, frecuencia, materializaciones y capacidad del motor.

## Ejemplo [1] · Examinar un plan (PostgreSQL después de build)

```sql
explain select * from dbt_dev.fct_orders where customer_id=1;
```

Medir con planes y tiempos, no asumir que más modelos significa peor rendimiento.

### Resultado

Un plan del motor; con cuatro filas puede elegir scan secuencial aunque exista un índice.

## Para recordar

Medir con planes y tiempos, no asumir que más modelos significa peor rendimiento.
