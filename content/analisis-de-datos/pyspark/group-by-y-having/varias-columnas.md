---
titulo: Varias columnas
orden: 20
busqueda:
  - Varias columnas
  - contar por cliente y estado
  - group by y having
plantilla: curso
---

## Explicación

Agrupar por varias columnas produce grupos por combinación, no un cálculo independiente para cada columna.

## Ejemplo [1] · Contar por cliente y estado

```python
orders.groupBy("customer_id","status").count().orderBy("customer_id","status").show()
```

### Resultado

(1,completed,2), (2,cancelled,1), (2,completed,1), (3,completed,2).

## Para recordar

Agrupar por cliente y estado distingue dos estados del mismo cliente.
