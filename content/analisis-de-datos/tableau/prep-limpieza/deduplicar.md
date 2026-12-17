---
titulo: Deduplicar
orden: 50
busqueda:
  - duplicate rows
  - row number
  - eliminar duplicados
plantilla: curso
---

## Explicación

Deduplicar conserva un registro por clave según un criterio explícito.

## Ejemplo [1] · Conservar primer registro de cada correo

1. Filtra Email no nulo y crea cálculo { PARTITION [Email] : { ORDERBY [LeadID] ASC : ROW_NUMBER() } }
2. filtra resultado a 1.

### Resultado

Quedan L01 y L03.

## Para recordar

Distingue duplicado de entidad y duplicado exacto.

## Nota

Sintaxis de Prep para ROW_NUMBER; no es la sintaxis de cálculo de tabla de Desktop.
