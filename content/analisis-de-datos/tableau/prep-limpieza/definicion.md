---
titulo: "Tableau Prep: limpieza"
orden: 10
busqueda:
  - clean
  - data cleaning
  - calidad
plantilla: curso
---

## Explicación

La limpieza corrige tipos, faltantes, etiquetas y registros repetidos mediante pasos documentados.

## Ejemplo [1] · Normalizar origen

En Clean Step de leads crea LOWER(TRIM([Origen])) como Origen limpio.

### Resultado

web para L01, L02 y L04; tienda para L03.

## Para recordar

No elimines registros sin definir la regla de negocio.
