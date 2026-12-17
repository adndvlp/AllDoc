---
titulo: cumprod
orden: 50
busqueda:
  - cumprod
  - calcular crecimiento compuesto
  - pandas acumulados y secuencias
plantilla: curso
---

## Explicación

Multiplica valores acumulativamente.

## Ejemplo [1] · Calcular crecimiento compuesto

```python probar
(1+pd.Series([0.1,-0.1,0.2])).cumprod().round(3)
```

Para acumular rendimientos, multiplica factores 1+tasa.

### Resultado · Ver resultado en pandas 2.2.3

```text
0    1.100
1    0.990
2    1.188
```

## Para recordar

Para acumular rendimientos, multiplica factores 1+tasa.
