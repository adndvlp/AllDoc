---
titulo: Conservar el más reciente
orden: 30
busqueda:
  - Unique y duplicados
  - Conservar el más reciente
  - Último pedido por cliente
plantilla: curso
---

## Explicación

Sort antes de Unique controla cuál aparición se conserva.

## Ejemplo [1] · Último pedido por cliente

1. Sort order_date DESC, order_id DESC; Unique por customer_id.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

### Resultado

U contiene 102,104,105,107,108 (orden de salida no garantizado).

## Para recordar

Ordena con un desempate estable.
