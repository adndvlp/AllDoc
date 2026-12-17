---
titulo: Desviación estándar y error estándar
orden: 40
busqueda:
  - Desviación estándar y error estándar
  - Mostrar dispersión alrededor de la media
plantilla: curso
---

## Explicación

`sd` representa dispersión de observaciones; `se` representa incertidumbre de la media mediante su error estándar.

## Ejemplo [1] · Mostrar dispersión alrededor de la media

```python probar
sns.barplot(data=ventas, x="canal", y="ingresos", errorbar="sd", color="steelblue")
```

Cada intervalo muestra media ± una desviación estándar muestral.

### Resultado

Dos barras con intervalos de dispersión.

## Para recordar

SD y SE no son equivalentes; SE suele ser menor.
