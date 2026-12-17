---
titulo: Reducir filas y granularidad
orden: 80
busqueda:
  - reduce granularity
  - remove rows
  - optimization
plantilla: curso
---

## Explicación

Eliminar filas no necesarias o cargar agregados en lugar de detalle reduce volumen, pero puede impedir análisis posteriores.

## Ejemplo [1] · Comparar detalle y resumen mensual

1. En copia de Pedidos de Power Query, calcula ImporteLinea, filtra completed, agrega AñoMes y agrupa por mes sumando ImporteLinea.
2. Compara número de filas y total con modelo de detalle.

### Resultado

Cuatro filas mensuales: 100, 200, 200 y 600; total 1100. Se pierde detalle de clientes/pedidos si no se conserva en otra tabla.

## Para recordar

Conserva el detalle cuando lo necesiten KPIs o drillthrough.
