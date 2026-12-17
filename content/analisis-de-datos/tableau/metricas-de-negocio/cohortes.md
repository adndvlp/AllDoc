---
titulo: Cohortes
orden: 80
busqueda:
  - cohort
  - first purchase
  - retención
plantilla: curso
---

## Explicación

Agrupan entidades por un evento inicial, como su primera compra.

## Ejemplo [1] · Cohorte primera compra

1. Crea { FIXED [ClienteID] : MIN(IF [Estado]='Completado' THEN [Fecha] END) }
2. trunca resultado a mes y cuenta compradores por cohorte.

### Resultado

Enero: C01 y C02; marzo: C03 y C04.

## Para recordar

Define si el evento exige pedido completado.
