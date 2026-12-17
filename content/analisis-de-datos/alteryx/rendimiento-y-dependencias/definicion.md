---
titulo: Rendimiento y dependencias
orden: 10
busqueda:
  - Rendimiento y dependencias
  - qué es
  - cómo usar rendimiento y dependencias
plantilla: curso
---

## Explicación

Optimizar un workflow consiste en reducir trabajo innecesario sin alterar el resultado definido.

## Ejemplo [1] · Reducir columnas temprano

1. Compara pedidos → Select order_id,amount → Summarize frente a flujo que conserva 5 columnas hasta el final.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

### Resultado

La suma de amount es 1800 en ambos; tiempo y memoria dependen de los datos.

## Para recordar

Mide antes y después sobre los mismos datos.
