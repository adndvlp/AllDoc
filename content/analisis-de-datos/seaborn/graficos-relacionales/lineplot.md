---
titulo: lineplot
orden: 30
busqueda:
  - lineplot
  - Mostrar ingresos diarios totales
plantilla: curso
---

## Explicación

Conecta valores según un orden, y por defecto estima la media de valores repetidos en X para cada grupo.

## Ejemplo [1] · Mostrar ingresos diarios totales

```python probar
sns.lineplot(data=ventas, x="fecha", y="ingresos", estimator="sum", errorbar=None, marker="o")
```

La suma sustituye la media por defecto.

### Resultado

Cuatro fechas con 400, 480, 560 y 640.

## Para recordar

Si quieres totales, agrega antes o utiliza un estimador adecuado.
