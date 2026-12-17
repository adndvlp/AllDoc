---
titulo: Fechas en Power Query
orden: 70
busqueda:
  - date year month
  - duration
plantilla: curso
---

## Explicación

Las transformaciones de fecha extraen componentes o calculan duraciones antes de cargar.

## Ejemplo [1] · Calcular días de envío

1. En referencia de Pedidos agrega columna `if [Envio] = null then null else Duration.Days([Envio] - [Fecha])`.

### Resultado

Pedido 4: 3; pedido 5: null.

## Para recordar

Una duración no es una fecha.
