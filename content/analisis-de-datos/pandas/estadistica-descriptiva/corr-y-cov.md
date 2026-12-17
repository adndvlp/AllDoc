---
titulo: corr y cov
orden: 30
busqueda:
  - corr y cov
  - comparar indicadores
  - pandas estadística descriptiva
plantilla: curso
---

## Explicación

corr mide asociación normalizada; cov mide variación conjunta en las unidades originales.

## Ejemplo [1] · Comparar indicadores

```python probar
t = pd.DataFrame({'visitas':[10,20,30],'compras':[1,3,2]})
t.corr().round(2), t.cov().round(2)
```

Pearson mide asociación lineal y no prueba causalidad.

### Resultado · Ver resultado en pandas 2.2.3

```text
1)
         visitas  compras
visitas      1.0      0.5
compras      0.5      1.0

2)
         visitas  compras
visitas    100.0      5.0
compras      5.0      1.0
```

## Para recordar

Pearson mide asociación lineal y no prueba causalidad.
