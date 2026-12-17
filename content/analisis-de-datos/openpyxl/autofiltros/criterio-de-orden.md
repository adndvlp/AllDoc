---
titulo: add_sort_condition()
orden: 30
busqueda:
  - ordenar por precio
  - add_sort_condition
plantilla: curso
---

## Explicación

Configura un criterio de ordenación sobre un rango.

## Ejemplo [1] · Configurar orden descendente por precio

```python probar
ws.auto_filter.ref = 'A1:G6'
ws.auto_filter.add_sort_condition('E2:E6',descending=True)
print(ws.auto_filter.sortState.sortCondition[0].descending)
```

### Resultado

True; los valores en la hoja conservan su posición inicial hasta que se aplique el orden.

## Para recordar

No reordena físicamente los datos desde Python.

## Nota

El efecto visual o de cálculo se observa en Excel; el código configura o almacena sus propiedades.
