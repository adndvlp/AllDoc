---
titulo: Reestructuración de tablas
orden: 10
busqueda:
  - reestructuración de tablas
  - qué es reestructuración de tablas
  - cómo usar reestructuración de tablas en pandas
plantilla: curso
---

## Explicación

Cambiar la forma permite pasar de registros largos a matrices anchas y viceversa.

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

Elige una forma que conserve el nivel de detalle.
