---
titulo: Métricas de negocio
orden: 10
busqueda:
  - KPI
  - métricas
  - business analysis
plantilla: curso
---

## Explicación

Un KPI debe indicar población, periodo, unidad y fórmula; las medidas permiten reproducirlo y verificarlo.

## Ejemplo [1] · Medir pedidos completados

```dax
Tasa completados = DIVIDE([Pedidos completados], [Pedidos total])
```

### Resultado

87.5% global sin filtro de Estado.

## Para recordar

Define numerador y denominador antes de visualizar.

## Nota

Si el informe filtra Estado, decide si el denominador debe ignorarlo.
