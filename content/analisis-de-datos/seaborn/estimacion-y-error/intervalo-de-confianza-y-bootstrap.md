---
titulo: Intervalo de confianza y bootstrap
orden: 60
busqueda:
  - Intervalo de confianza y bootstrap
  - Estimar incertidumbre de la media
plantilla: curso
---

## Explicación

`ci` estima incertidumbre del estadístico mediante remuestreo con reemplazo; `n_boot` controla las réplicas y `seed` permite repetirlas.

## Ejemplo [1] · Estimar incertidumbre de la media

```python probar
sns.barplot(data=ventas, x="canal", y="ingresos", errorbar=("ci", 95), n_boot=500, seed=42, color="steelblue")
```

El remuestreo aproxima la incertidumbre de cada media.

### Resultado

Barras con intervalos de confianza reproducibles en el mismo entorno.

## Para recordar

Un IC del 95 % no significa que el 95 % de las observaciones esté dentro.
