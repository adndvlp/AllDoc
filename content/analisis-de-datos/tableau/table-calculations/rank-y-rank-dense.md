---
titulo: RANK y RANK_DENSE
orden: 70
busqueda:
  - ranking
  - dense rank
plantilla: curso
---

## Explicación

Asignan posiciones por valor; RANK deja huecos tras empates, RANK_DENSE no.

## Ejemplo [1] · Rankear productos

1. Producto en Rows
2. RANK(SUM([Ventas]),'desc')
3. Table (Down).

### Resultado

Silla 1, Teclado 2, Lampara 3, Mouse 4.

## Para recordar

No uses INDEX como equivalente de rank por valor.
