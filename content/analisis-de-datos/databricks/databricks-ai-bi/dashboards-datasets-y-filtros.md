---
titulo: Dashboards, datasets y filtros
orden: 30
busqueda:
  - dashboard
  - visualization
  - filter
  - dataset
plantilla: curso
---

## Explicación

Un dashboard contiene datasets, visualizaciones y filtros que cambian las filas o métricas mostradas.

## Ejemplo [1] · Crear un gráfico por estado

1. Crea un AI/BI dashboard y un dataset con `SELECT status,COUNT(*) AS n FROM orders GROUP BY status`.
2. Añade un gráfico de barras con status y n.
3. Añade un filtro de status conectado al dataset.

### Resultado

Dos barras: cancelled=2 y completed=6; al elegir completed solo queda la barra 6.

## Para recordar

Comprueba que un filtro afecte a las visualizaciones previstas.
