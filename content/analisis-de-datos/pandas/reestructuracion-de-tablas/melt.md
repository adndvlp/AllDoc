---
titulo: melt
orden: 50
busqueda:
  - melt
  - pasar presupuesto a formato largo
  - pandas reestructuración de tablas
plantilla: curso
---

## Explicación

Convierte columnas de medidas en filas, conservando identificadores.

## Ejemplo [1] · Pasar presupuesto a formato largo

```python probar
t = pd.DataFrame({'canal':['web','tienda'],'feb':[100,200],'mar':[150,250]})
t.melt(id_vars='canal',var_name='mes',value_name='presupuesto')
```

id_vars identifica; value_vars indica columnas a transformar.

### Resultado · Ver resultado en pandas 2.2.3

```text
    canal  mes  presupuesto
0     web  feb          100
1  tienda  feb          200
2     web  mar          150
3  tienda  mar          250
```

## Para recordar

id_vars identifica; value_vars indica columnas a transformar.
