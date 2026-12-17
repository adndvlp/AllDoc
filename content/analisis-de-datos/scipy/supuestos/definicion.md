---
titulo: Normalidad y varianzas
orden: 10
busqueda:
  - shapiro
  - levene
  - normalidad
  - varianzas
plantilla: curso
---

## Explicación

Las pruebas de normalidad y homogeneidad de varianzas aportan evidencia sobre supuestos de algunos métodos. No sustituyen la inspección del diseño ni de gráficos.

## Ejemplo [1] · Evaluar normalidad de importes

```python probar
r = stats.shapiro(canal_a)
print(round(r.statistic, 4), round(r.pvalue, 4))
```

H0 es que la muestra proviene de una distribución normal.

### Resultado

```text
0.9813 0.9691
```

## Para recordar

Un p alto no demuestra normalidad ni igualdad de varianzas.
