---
titulo: "Medallion: Bronze, Silver y Gold"
orden: 30
busqueda:
  - bronze silver gold
  - capas
  - medallion
plantilla: curso
---

## Explicación

Bronze conserva lo recibido, Silver aplica reglas de calidad y Gold prepara productos de datos para negocio. Son capas lógicas, no tipos especiales de tabla.

## Ejemplo [1] · Clasificar los datos de pedidos

1. Bronze: conserva todos los eventos de origen, incluidos duplicados.
2. Silver: valida `order_id`, fecha y monto; conserva una versión por pedido.
3. Gold: agrega ventas completadas por país.

### Resultado

Tres conjuntos con granularidades y responsabilidades diferentes.

## Para recordar

Raw → limpio → consumo.
