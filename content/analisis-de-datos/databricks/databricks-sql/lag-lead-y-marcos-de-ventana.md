---
titulo: LAG, LEAD y marcos de ventana
orden: 200
busqueda:
  - lag
  - lead
  - running total
  - rows
  - range
  - moving average
plantilla: curso
---

## Explicación

LAG y LEAD consultan filas anteriores o siguientes; ROWS/RANGE define el marco para funciones que lo admiten, como SUM o AVG.

## Ejemplo [1] · Calcular acumulado y pedido previo

```sql
SELECT order_id, amount, LAG(amount) OVER(ORDER BY order_date,order_id) AS anterior,
 SUM(amount) OVER(ORDER BY order_date,order_id ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS acumulado
FROM orders WHERE status='completed' ORDER BY order_date,order_id;
```

El marco ROWS acumula desde la primera fila hasta la actual, y el identificador desempata fechas.

### Resultado

101: anterior=NULL, acumulado=100; 102: anterior=100, acumulado=300; última fila: acumulado=950.

## Para recordar

Desempata fechas con un identificador único; el ORDER BY de OVER no ordena la salida final.
