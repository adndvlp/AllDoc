---
titulo: Estilo visual
orden: 10
busqueda:
  - estilo
  - colores
  - formato
  - apariencia
plantilla: curso
---

## Explicación

Las propiedades visuales modifican la apariencia de un objeto sin cambiar los datos que representa.

## Ejemplo [1] · Destacar las ventas reales

```python probar
fig, ax = plt.subplots()
ax.plot(meses, ventas, color='tab:blue', linewidth=2, marker='o')
ax.plot(meses, metas, color='gray', linestyle='--')
```

La línea de ventas se distingue de la referencia.

### Resultado

Una serie azul con puntos y una meta gris discontinua.

## Para recordar

Usa estilos consistentes y reserva el énfasis para información importante.
