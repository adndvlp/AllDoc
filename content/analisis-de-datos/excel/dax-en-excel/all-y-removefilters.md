---
titulo: ALL y REMOVEFILTERS
orden: 100
busqueda:
  - all
  - removefilters
  - participación
plantilla: curso
---

## Explicación

Permiten eliminar filtros de columnas o tablas para calcular totales de referencia.

## Ejemplo [1] · Participación de canal

```dax
ParticipacionCanal := DIVIDE([Ventas], CALCULATE([Ventas], ALL(tSales[channel])))
```

Quita solo los filtros que deben ignorarse. Practica este ejemplo en Excel con las funciones indicadas en la ficha.

### Resultado

En pivot por channel: Online 66.67%, Store 33.33%.

## Para recordar

Quita solo los filtros que deben ignorarse.

## Nota

ALL como modificador es una alternativa compatible con Power Pivot clásico; REMOVEFILTERS no está disponible en todas las versiones del motor DAX de Excel.
