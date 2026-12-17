---
titulo: light_palette y dark_palette
orden: 50
busqueda:
  - light_palette y dark_palette
  - Crear un gradiente personalizado
plantilla: curso
---

## Explicación

Crean gradientes desde un color claro u oscuro hasta el color elegido.

## Ejemplo [1] · Crear un gradiente personalizado

```python probar
sns.heatmap(matriz, cmap=sns.light_palette("seagreen", as_cmap=True), annot=True, fmt=".0f")
```

Los valores se representan mediante intensidad de verde.

### Resultado

Matriz en tonos verdes de distinta intensidad.

## Para recordar

`as_cmap=True` devuelve un mapa de color para valores continuos.
