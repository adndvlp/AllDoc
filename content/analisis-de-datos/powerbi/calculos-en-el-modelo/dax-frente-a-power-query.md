---
titulo: DAX frente a Power Query
orden: 50
busqueda:
  - M vs DAX
  - ETL
  - cálculo
plantilla: curso
---

## Explicación

M transforma datos antes de cargar; DAX calcula en el modelo y puede aprovechar su contexto y relaciones.

## Ejemplo [1] · Comparar un atributo y una métrica

1. En Power Query de referencia agrega `[Cantidad] * [Precio]`.
2. En el modelo usa Ventas en una tarjeta y filtra Mexico.

### Resultado

La columna calcula importes por fila; la tarjeta cambia de 1100 a 820.

## Para recordar

Prepara atributos estables en origen o M; usa medidas para análisis dinámico.
