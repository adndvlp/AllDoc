---
titulo: Compute Using
orden: 20
busqueda:
  - table down
  - across
  - specific dimensions
  - partitioning
plantilla: curso
---

## Explicación

Determina qué dimensiones se recorren (addressing) y cuáles separan el cálculo en particiones.

## Ejemplo [1] · Reiniciar acumulado por región

1. Region y Mes venta en Rows
2. RUNNING_SUM(SUM([Ventas])) en Text
3. Edit Table Calculation > Specific Dimensions: marca Mes venta y deja Region sin marcar.

### Resultado

Norte: 300, 500, 700; Sur: 300, 350, 1050.

## Para recordar

Las dimensiones no marcadas en Specific Dimensions separan particiones.
