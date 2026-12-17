---
titulo: ROUND y modos de redondeo
orden: 20
busqueda:
  - ROUND
  - Number.Round
  - redondeo
plantilla: curso
---

## Explicación

`Number.Round` redondea a la precisión indicada; permite elegir un modo para los empates.

## Ejemplo [1] · Comparar dos modos de redondeo

```powerquery
{Number.Round(2.5), Number.Round(2.5, 0, RoundingMode.AwayFromZero)}
```

Ambas funciones redondean a entero.

### Resultado

{2,3}.

## Para recordar

El redondeo predeterminado usa empate al par; especifica un modo si el negocio exige otro.
