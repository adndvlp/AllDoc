---
titulo: LOOKUP
orden: 40
busqueda:
  - lag
  - lead
  - valor previo
plantilla: curso
---

## Explicación

Devuelve el valor de una marca a un desplazamiento relativo; -1 consulta la anterior.

## Ejemplo [1] · Comparar mes anterior

1. Vista por Mes venta ascendente
2. LOOKUP(SUM([Ventas]),-1)
3. Table (Down).

### Resultado

NULL, 600, 250.

## Para recordar

La primera marca no tiene anterior.
