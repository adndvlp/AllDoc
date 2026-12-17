---
titulo: Figure y Axes
orden: 40
busqueda:
  - Figure y Axes
  - Crear un área de dibujo
plantilla: curso
---

## Explicación

Una Figure es el contenedor completo; un Axes es la zona donde se dibuja un gráfico.

## Ejemplo [1] · Crear un área de dibujo

```python probar
fig, ax = plt.subplots(figsize=(6, 4))
sns.scatterplot(data=ventas, x="inversion", y="ingresos", ax=ax)
```

`ax` especifica el destino del gráfico.

### Resultado

Una figura de 6 × 4 pulgadas con un gráfico.

## Para recordar

Un Axes no es lo mismo que un eje X o Y.
