---
titulo: Pruebas t
orden: 10
busqueda:
  - ttest_1samp
  - ttest_ind
  - ttest_rel
  - welch
plantilla: curso
---

## Explicación

Las pruebas t contrastan medias o medias de diferencias. Se elige entre una muestra, grupos independientes y observaciones emparejadas.

## Ejemplo [1] · Comparar dos canales independientes con Welch

```python probar
r = stats.ttest_ind(canal_a, canal_b, equal_var=False)
print(round(r.statistic, 4), round(r.pvalue, 4))
```

Welch no exige varianzas iguales; sí requiere independencia entre observaciones.

### Resultado

```text
-2.1309 0.0521
```

## Para recordar

Identifica primero si los grupos son independientes o emparejados.
