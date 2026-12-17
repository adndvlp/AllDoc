---
titulo: Actualización y gateways
orden: 10
busqueda:
  - refresh
  - gateway
  - scheduled refresh
plantilla: curso
---

## Explicación

Actualizar recupera cambios del origen para modelos Import; un gateway conecta orígenes que Service no puede alcanzar directamente.

## Ejemplo [1] · Actualizar un CSV

1. En modelo de prueba que importa CSV externo añade una fila válida al archivo.
2. En Desktop pulsa Actualizar.
3. Compara recuento anterior y posterior.

### Resultado

Si el archivo tenía ocho pedidos y agregaste uno, la tarjeta Pedidos total pasa a nueve.

## Para recordar

Actualizar visual no siempre actualiza el modelo.

## Nota

No aplica a una tabla introducida manualmente: usa CSV conectado; restaura el archivo de prueba.
