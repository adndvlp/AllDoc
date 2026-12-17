---
titulo: width, dodge y gap
orden: 30
busqueda:
  - width, dodge y gap
  - Separar barras agrupadas
plantilla: curso
---

## Explicación

`width` controla el ancho; `dodge` desplaza grupos; `gap` deja espacio entre elementos desplazados en funciones compatibles.

## Ejemplo [1] · Separar barras agrupadas

```python probar
sns.barplot(data=ventas, x="region", y="ingresos", hue="canal", width=.8, dodge=True, gap=.15, errorbar=None)
```

El espacio facilita distinguir canales.

### Resultado

Cuatro barras agrupadas con separación.

## Para recordar

La separación visual no cambia el cálculo.
