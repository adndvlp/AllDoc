---
titulo: Suavizado local y ajuste robusto
orden: 50
busqueda:
  - Suavizado local y ajuste robusto
  - Explorar una tendencia local
plantilla: curso
---

## Explicación

LOWESS explora relaciones no lineales sin imponer un polinomio global; el ajuste robusto reduce la influencia de observaciones extremas.

## Ejemplo [1] · Explorar una tendencia local

```python probar
sns.regplot(data=ventas, x="inversion", y="ingresos", lowess=True, ci=None)
```

Se ajusta localmente una curva a los datos.

### Resultado

Curva suavizada junto a los puntos.

## Para recordar

LOWESS y robust son modelos distintos; no combines sus opciones.
