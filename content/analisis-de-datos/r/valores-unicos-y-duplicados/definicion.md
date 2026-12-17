---
titulo: Valores únicos y duplicados
orden: 10
busqueda:
  - DISTINCT
  - unique
  - duplicados
plantilla: curso
---

## Explicación

`distinct()` conserva filas únicas según las columnas elegidas; `duplicated()` señala repeticiones.

## Ejemplo [1] · Mostrar países únicos

```r probar
clientes |> distinct(pais)
```

NA se conserva como un valor distinto.

### Resultado

Tres filas en orden de aparición: MX, ES, NA.

## Para recordar

Define qué columnas identifican un registro duplicado.
