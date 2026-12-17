---
titulo: Densidad y distribución acumulada
orden: 10
busqueda:
  - Densidad y distribución acumulada
  - Comparar formas de distribución
plantilla: curso
---

## Explicación

KDE estima una distribución continua; ECDF muestra la proporción observada hasta cada valor.

## Ejemplo [1] · Comparar formas de distribución

```python probar
sns.kdeplot(data=ventas, x="ingresos", hue="canal")
```

Una curva por canal resume su distribución estimada.

### Resultado

Dos curvas de densidad.

## Para recordar

KDE suaviza; ECDF no necesita intervalos ni suavizado.
