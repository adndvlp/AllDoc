---
titulo: add_filter_column()
orden: 20
busqueda:
  - add_filter_column
  - filtro región
plantilla: curso
---

## Explicación

Define los valores aceptados en una columna relativa al rango filtrado.

## Ejemplo [1] · Configurar regiones admitidas

```python probar
ws.auto_filter.ref = 'A1:G6'
ws.auto_filter.add_filter_column(2,['Norte','Sur'])
print(ws.auto_filter.filterColumn[0].colId,ws.max_row)
```

### Resultado

2 6; los datos siguen presentes.

## Para recordar

El índice col_id empieza en 0 dentro del rango, no en 1.

## Nota

El efecto visual o de cálculo se observa en Excel; el código configura o almacena sus propiedades.
