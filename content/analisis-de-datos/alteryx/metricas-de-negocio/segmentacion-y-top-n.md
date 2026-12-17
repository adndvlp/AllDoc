---
titulo: Segmentación y top N
orden: 30
busqueda:
  - Métricas de negocio
  - Segmentación y top N
  - Top de clientes
plantilla: curso
---

## Explicación

Clasifica entidades según agregados y selecciona los mejores según un criterio.

## Ejemplo [1] · Top de clientes

1. Filter completed → Summarize por cliente, Sum amount → Sort total DESC, customer_id ASC → Sample First 2.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

### Resultado

Cliente 4 (750) y cliente 1 (300).

## Para recordar

Clasifica al nivel cliente después de agregar pedidos.
