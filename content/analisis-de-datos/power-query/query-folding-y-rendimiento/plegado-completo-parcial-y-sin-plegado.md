---
titulo: Plegado completo, parcial y sin plegado
orden: 20
busqueda:
  - full partial no folding
  - evaluación
plantilla: curso
---

## Explicación

Un flujo puede delegar todas, algunas o ninguna de las transformaciones posteriores al origen.

## Ejemplo [1] · Comparar dos pasos de una consulta

1. Importa dbo.Ventas de SQL Server con ids 1 y 2 e importes 100 y 200
2. Filtra importe >= 100
3. Añade una columna personalizada y revisa Ver consulta nativa o diagnóstico en ambos pasos

Una operación compatible puede delegarse y otra procesarse en M.

### Resultado

La salida conserva las dos filas; la evidencia de plegado puede diferir por paso y conector.

## Para recordar

Comprueba los pasos y no supongas que todas las operaciones se ejecutan en SQL.
