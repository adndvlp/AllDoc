---
titulo: Top N dinámico
orden: 40
busqueda:
  - top parameter
  - top N
plantilla: curso
---

## Explicación

Un parámetro entero permite modificar cuántos miembros conserva un filtro Top.

## Ejemplo [1] · Cambiar número de productos

1. Crea parámetro entero N con rango 1 a 4
2. en filtro Top de Producto usa By field > Top [N] por SUM(Ventas).

### Resultado

N=2 muestra Silla y Teclado; N=1 solo Silla.

## Para recordar

Configura el universo antes del ranking.
