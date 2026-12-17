---
titulo: Revenue, coste y margen
orden: 20
busqueda:
  - revenue
  - cost
  - profit
  - gross margin
plantilla: curso
---

## Explicación

Revenue es ingreso; margen bruto resta coste de ventas y margen porcentual divide por revenue.

## Ejemplo [1] · Calcular margen bruto

```dax
Costo ventas = CALCULATE(SUMX(Pedidos, Pedidos[Cantidad]*RELATED(Productos[Costo])), Pedidos[Estado] = "completed")
Margen bruto = [Ventas] - [Costo ventas]
Margen % = DIVIDE([Margen bruto], [Ventas])
```

### Resultado

Coste 600, margen 500, margen 45.45%.

## Para recordar

Coste por unidad debe multiplicarse por cantidad de ventas completadas.

## Nota

Crea medidas por separado; Costos son ficticios y constantes.
