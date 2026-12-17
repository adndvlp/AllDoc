---
titulo: Cardinalidad y multiplicación de filas
orden: 50
busqueda:
  - Join y relaciones
  - Cardinalidad y multiplicación de filas
  - Detectar doble conteo
plantilla: curso
---

## Explicación

Un join uno-a-muchos repite la fila del lado uno; muchos-a-muchos multiplica coincidencias.

## Ejemplo [1] · Detectar doble conteo

1. Join pedidos e items por order_id. Compara Count Records antes y después.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

### Resultado

8 pedidos frente a 10 líneas; los pedidos 102 y 106 aparecen dos veces.

## Para recordar

No sumes un total de pedido repetido por sus líneas.
