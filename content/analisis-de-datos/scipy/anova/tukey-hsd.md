---
titulo: Tukey HSD
orden: 30
busqueda:
  - tukey_hsd
  - post
  - hoc
  - pares
plantilla: curso
---

## Explicación

Compara todos los pares de medias controlando el error familiar bajo sus supuestos.

## Ejemplo [1] · Evaluar A contra C

```python probar
r = stats.tukey_hsd(canal_a, canal_b, canal_c)
print(round(r.statistic[0, 2], 3), round(r.pvalue[0, 2], 4))
```

Se lee la comparación de los grupos en posiciones 0 y 2.

### Resultado

```text
-37.75 0.0013
```

## Para recordar

La matriz pvalue contiene un contraste por par.

## Nota

Con equal_var=False usa Games-Howell en SciPy 1.17.
