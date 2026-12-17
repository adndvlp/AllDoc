---
titulo: None, NaN, NA y NaT
orden: 80
busqueda:
  - none
  - nan
  - na y nat
  - comprobar marcadores de ausencia
  - pandas valores nulos
plantilla: curso
---

## Explicación

Son marcadores de ausencia para distintos tipos; pd.NA puede propagar incertidumbre.

## Ejemplo [1] · Comprobar marcadores de ausencia

```python probar
pd.Series([None,np.nan,pd.NA,pd.NaT],dtype='object').isna().tolist()
```

isna reconoce los cuatro.

### Resultado · Ver resultado en pandas 2.2.3

```text
[True, True, True, True]
```

## Para recordar

isna reconoce los cuatro.
