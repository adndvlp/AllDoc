---
titulo: Carga de consultas auxiliares
orden: 20
busqueda:
  - Enable Load
  - solo conexión
  - staging
plantilla: curso
---

## Explicación

Una consulta intermedia puede participar en otras sin aparecer como tabla final del modelo.

## Ejemplo [1] · Cargar solo la salida filtrada

1. Crea PedidosValidos como referencia de Pedidos y filtra completado
2. En Power BI Desktop desactiva Habilitar carga para Pedidos y mantenla para PedidosValidos
3. Cierra y aplica

En Excel puede usarse Solo crear conexión para consultas auxiliares, según versión.

### Resultado

PedidosValidos aparece cargada con 5 filas; Pedidos sigue disponible como consulta auxiliar.

## Para recordar

Deshabilitar la carga no elimina sus dependencias.
