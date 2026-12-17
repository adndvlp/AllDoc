---
titulo: DAX en Excel
orden: 10
busqueda:
  - DAX
  - medida
  - contexto de filtro
plantilla: curso
---

## Explicación

DAX es el lenguaje de cálculo del Modelo de datos; crea columnas calculadas y medidas que responden al contexto.

## Ejemplo [1] · Crear medida

```dax
ImporteTotal := SUM(tSales[amount])
```

DAX no es una fórmula de celda de Excel. Practica este ejemplo en Excel con las funciones indicadas en la ficha.

### Resultado

2100 sin filtros del modelo.

## Para recordar

DAX no es una fórmula de celda de Excel.

## Nota

Ejemplos para Power Pivot Windows. Define las medidas en el área de cálculo o diálogo Nueva medida; el diálogo puede pedir nombre y fórmula por separado. Usa los nombres de tabla del modelo; conserva las medidas creadas en este grupo para los ejemplos posteriores.
