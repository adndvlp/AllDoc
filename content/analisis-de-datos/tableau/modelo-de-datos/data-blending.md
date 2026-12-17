---
titulo: Data blending
orden: 100
busqueda:
  - blend
  - primary
  - secondary
  - linking field
plantilla: curso
---

## Explicación

Combina resultados agregados de fuentes independientes mediante campos de enlace en una hoja.

## Ejemplo [1] · Comparar metas regionales

1. Conecta ventas y metas como fuentes distintas
2. usa Region de ventas en Rows y activa enlace Region con metas
3. agrega SUM(Ventas) y SUM(Meta) secundaria.

### Resultado

Norte 700 frente a 700; Sur 1050 frente a 1100.

## Para recordar

La fuente primaria define la base de la vista.

## Nota

Verifica enlace activo; no confundir con join físico.
