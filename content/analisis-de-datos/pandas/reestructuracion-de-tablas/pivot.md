---
titulo: pivot
orden: 20
busqueda:
  - pivot
  - convertir metas en columnas
  - pandas reestructuración de tablas
plantilla: curso
---

## Explicación

Convierte valores de una columna en encabezados; exige una combinación única de índice y columna.

## Ejemplo [1] · Convertir metas en columnas

```python probar
t = pd.DataFrame({'mes':['feb','feb','mar'],'canal':['web','tienda','web'],'meta':[100,200,300]})
t.pivot(index='mes',columns='canal',values='meta')
```

Si hay duplicados, usa pivot_table con una agregación.

### Resultado · Ver resultado en pandas 2.2.3

```text
canal  tienda    web
mes                 
feb     200.0  100.0
mar       NaN  300.0
```

## Para recordar

Si hay duplicados, usa pivot_table con una agregación.
