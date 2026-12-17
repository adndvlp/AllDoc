---
titulo: Self join
orden: 60
busqueda:
  - Join y relaciones
  - Self join
  - Buscar pedidos del mismo cliente
plantilla: curso
---

## Explicación

Conecta dos copias de la misma fuente para relacionar filas consigo mismas.

## Ejemplo [1] · Buscar pedidos del mismo cliente

1. Duplica pedidos y Join por customer_id; Filter para left order_id menor que right order_id.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

### Resultado

Pares 101/102, 103/104, 106/108.

## Para recordar

Identifica el significado de cada copia.
