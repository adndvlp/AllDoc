---
titulo: Conversión y funnels
orden: 100
busqueda:
  - funnel
  - conversion rate
plantilla: curso
---

## Explicación

Un funnel compara entidades que pasan por etapas definidas, idealmente en orden y con una misma población.

## Ejemplo [1] · Medir finalización de pedidos

Usa COUNTD([Pedido]) como pedidos registrados y COUNTD(IF [Estado]='Completado' THEN [Pedido] END) como completados.

### Resultado

7 registrados, 6 completados, tasa 85.71%; no hay datos de visitas.

## Para recordar

La conversión de pedidos no es conversión de visitas.
