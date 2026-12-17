---
titulo: FILTER
orden: 40
busqueda:
  - FILTRAR
  - filtro fórmula
plantilla: curso
---

## Explicación

Devuelve filas o columnas que cumplen una condición.

## Ejemplo [1] · Extraer pedidos cancelados

```excel probar
=FILTER(tSales[order_id],tSales[status]="cancelled","Sin pedidos")
```

La matriz de condiciones debe corresponder al tamaño del eje filtrado.

### Resultado

103\.

## Para recordar

La matriz de condiciones debe corresponder al tamaño del eje filtrado.
