---
titulo: SUM y AVERAGE
orden: 20
busqueda:
  - suma
  - promedio
  - SUM
  - AVERAGE
plantilla: curso
---

## Explicación

SUM suma valores de una columna; AVERAGE calcula su media excluyendo blancos.

## Ejemplo [1] · Comparar precio y cantidad

```dax
Precio medio = AVERAGE(Pedidos[Precio])
Unidades = SUM(Pedidos[Cantidad])
```

### Resultado

Precio medio 98.75; unidades 12.

## Para recordar

AVERAGE(Precio) no equivale a ticket ni a precio ponderado.

## Nota

Crea medidas independientes.
