---
titulo: Funnel de conversión
orden: 90
busqueda:
  - funnel
  - conversion rate
  - stages
plantilla: curso
---

## Explicación

Un funnel calcula la progresión de entidades entre etapas definidas. Si el orden temporal es importante, comprueba que cada etapa ocurra después de la anterior.

## Ejemplo [1] · Medir el paso de clientes registrados a compradores

```sql
SELECT COUNT(*) AS registrados,COUNT_IF(n>0) AS compradores FROM (SELECT c.customer_id,COUNT(o.order_id) AS n FROM customers c LEFT JOIN orders o ON c.customer_id=o.customer_id AND o.status='completed' GROUP BY c.customer_id);
```

### Resultado

registrados=5, compradores=4; conversión=80%.

## Para recordar

Define el evento de entrada y la ventana antes de contar.
