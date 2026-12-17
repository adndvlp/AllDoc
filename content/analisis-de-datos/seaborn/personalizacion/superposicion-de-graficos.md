---
titulo: Superposición de gráficos
orden: 100
busqueda:
  - Superposición de gráficos
  - Mostrar cajas y datos originales
plantilla: curso
---

## Explicación

Varias funciones axes-level pueden dibujar sobre el mismo Axes.

## Ejemplo [1] · Mostrar cajas y datos originales

```python probar
fig, ax = plt.subplots()
sns.boxplot(data=ventas, x="canal", y="ingresos", ax=ax)
sns.stripplot(data=ventas, x="canal", y="ingresos", color="black", alpha=.6, ax=ax)
```

Los puntos complementan el resumen de la distribución.

### Resultado

Dos cajas con ocho observaciones superpuestas cada una.

## Para recordar

Comprueba que los ejes y categorías sean compatibles antes de combinar capas.
