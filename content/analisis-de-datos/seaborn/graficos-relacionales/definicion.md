---
titulo: Gráficos relacionales
orden: 10
busqueda:
  - Gráficos relacionales
  - Relacionar inversión e ingresos
plantilla: curso
---

## Explicación

Los gráficos relacionales ayudan a estudiar cómo se relacionan variables cuantitativas o cómo cambian a lo largo del tiempo.

## Ejemplo [1] · Relacionar inversión e ingresos

```python probar
sns.scatterplot(data=ventas, x="inversion", y="ingresos")
```

No se unen las observaciones.

### Resultado

Una nube de puntos con asociación positiva.

## Para recordar

Dispersión para relación; líneas para evolución.
