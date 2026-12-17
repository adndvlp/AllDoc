---
titulo: Multi-fact relationships
orden: 110
busqueda:
  - multi fact
  - shared dimensions
  - metas y ventas
plantilla: curso
---

## Explicación

Desde 2024.2, el modelo permite varias tablas base de hechos conectadas por dimensiones compartidas.

## Ejemplo [1] · Comparar hechos mensuales

1. Crea dimensión de Region y Mes con las seis claves únicas de metas
2. configura ventas y metas como tablas base y relaciónalas con dicha dimensión por región y mes.

### Resultado

Las seis combinaciones se pueden comparar sin sumar metas repetidas. Por ejemplo, Norte enero: ventas 300 y meta 250.

## Para recordar

Relaciona hechos mediante dimensiones comunes, no mediante una clave no única directa.

## Nota

Requiere versión 2024.2+ y fuente compatible; configura el modelo según la documentación.
