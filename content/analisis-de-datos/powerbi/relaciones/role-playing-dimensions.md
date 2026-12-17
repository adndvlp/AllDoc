---
titulo: Role-playing dimensions
orden: 50
busqueda:
  - role playing
  - fechas múltiples
plantilla: curso
---

## Explicación

Una dimensión con varios roles puede duplicarse como tablas separadas para filtrar cada rol independientemente.

## Ejemplo [1] · Crear calendario de envío

1. En copia del modelo crea tabla CalendarioEnvio = Calendario.
2. Relaciona su Date con Pedidos[Envio] activamente y deja Calendario con Fecha.

### Resultado

Dos segmentadores independientes, uno para fecha de pedido y otro de envío.

## Para recordar

Usa dimensiones separadas si ambos roles deben filtrar simultáneamente.
