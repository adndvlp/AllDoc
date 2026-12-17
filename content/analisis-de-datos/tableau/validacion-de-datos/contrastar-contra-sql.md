---
titulo: Contrastar contra SQL
orden: 40
busqueda:
  - validar SQL
  - reconciliar
  - sumas
plantilla: curso
---

## Explicación

Una consulta externa con la misma población y granularidad permite verificar agregados.

## Ejemplo [1] · Validar pedidos completados

1. En una base de prueba con ventas ejecuta SELECT SUM(Ventas), COUNT(DISTINCT Pedido) FROM ventas WHERE Estado='Completado'
2. compara con la hoja filtrada.

### Resultado

Ambas deben mostrar 1700 y 6.

## Para recordar

Iguala filtros y tratamiento de nulos.
