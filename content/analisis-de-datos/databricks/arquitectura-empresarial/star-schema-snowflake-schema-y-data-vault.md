---
titulo: Star schema, Snowflake schema y Data Vault
orden: 20
busqueda:
  - star schema
  - snowflake schema
  - Data Vault
  - hub
  - link
  - satellite
plantilla: curso
---

## Explicación

Star schema organiza hechos y dimensiones; snowflake schema normaliza dimensiones relacionadas; Data Vault separa claves de negocio, relaciones e históricos en hubs, links y satellites.

## Ejemplo [1] · Comparar modelados para pedidos

1. Define order_id como grano de hechos de pedido.
2. En estrella conecta dimensiones cliente y fecha.
3. En Data Vault representa claves de cliente/pedido en hubs, su relación en un link y atributos históricos en satellites.

### Resultado

Dos modelos con objetivos distintos, no dos nombres para la misma estructura.

## Para recordar

Elige modelo según consumo, trazabilidad e historial necesarios.
