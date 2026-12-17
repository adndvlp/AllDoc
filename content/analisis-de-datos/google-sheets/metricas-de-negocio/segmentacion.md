---
titulo: Segmentación
orden: 80
busqueda:
  - Segmentación
  - clasificar importe de pedido
plantilla: curso
---

## Explicación

Divide registros en grupos útiles para el análisis según reglas definidas.

## Ejemplo [1] · Clasificar importe de pedido

```excel probar
=IFS(Ventas!J4>=500,"Alto",Ventas!J4>=200,"Medio",TRUE,"Bajo")
```

### Resultado

Alto.

## Para recordar

Evita límites solapados o sin categoría.
