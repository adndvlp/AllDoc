---
titulo: List.Accumulate
orden: 30
busqueda:
  - fold
  - reduce
  - acumulador
  - List.Accumulate
plantilla: curso
---

## Explicación

Acumula un estado inicial mientras recorre una lista. La función recibe el estado anterior y el elemento actual.

## Ejemplo [1] · Sumar incrementos de saldo

```powerquery
List.Accumulate({100,-20,50},0,(saldo,movimiento)=>saldo+movimiento)
```

El saldo cambia con cada movimiento.

### Resultado

130\.

## Para recordar

Define un estado inicial coherente con lo que quieres devolver.
