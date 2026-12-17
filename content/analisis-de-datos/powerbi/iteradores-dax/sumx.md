---
titulo: SUMX
orden: 20
busqueda:
  - sumx
  - precio por cantidad
  - revenue
plantilla: curso
---

## Explicación

Evalúa una expresión numérica por fila y suma resultados.

## Ejemplo [1] · Calcular ventas de líneas

```dax
Importe alternativo = SUMX(Pedidos, Pedidos[Cantidad] * Pedidos[Precio])
```

### Resultado

1150; no equivale a SUM(Cantidad)*SUM(Precio).

## Para recordar

Multiplica por fila antes de sumar.
