---
titulo: Unicidad y granularidad
orden: 20
busqueda:
  - primary key
  - duplicate id
  - granularidad
plantilla: curso
---

## Explicación

Una clave debe ser única en la tabla que representa una entidad o evento único.

## Ejemplo [1] · Comprobar pedidos únicos

```excel probar
=COUNTA(tSales[order_id])-ROWS(UNIQUE(tSales[order_id]))
```

Verifica qué representa cada fila antes de contarla.

### Resultado

0 duplicados de id, con los datos sin blancos.

## Para recordar

Verifica qué representa cada fila antes de contarla.

## Nota

Excel moderno; alternativa clásica: columna COUNTIF y revisión de valores mayores a 1.
