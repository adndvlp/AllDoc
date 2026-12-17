---
titulo: Optimización de consultas y medidas
orden: 50
busqueda:
  - dax optimization
  - filter performance
plantilla: curso
---

## Explicación

Filtros simples, eliminación de trabajo redundante y un modelo estrella ayudan a evitar cálculos costosos.

## Ejemplo [1] · Comparar dos medidas

1. Crea `Ventas A = CALCULATE([Importe], Pedidos[Estado]="completed")` y `Ventas B = CALCULATE([Importe], FILTER(ALL(Pedidos[Estado]), Pedidos[Estado]="completed"))`.
2. Compara sin filtros y por país; mide tiempos.

### Resultado

Ambas dan 1100 global, 820 Mexico y 280 Espana; el tiempo no está predeterminado.

## Para recordar

Compara resultados y tiempos, no solo longitud de fórmula.
