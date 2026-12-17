---
titulo: "Objects API: posición y escalas"
orden: 10
busqueda:
  - "Objects API: posición y escalas"
  - Separar barras por canal
plantilla: curso
---

## Explicación

Las transformaciones de posición modifican dónde se dibujan las marcas; las escalas traducen valores a propiedades gráficas.

## Ejemplo [1] · Separar barras por canal

```python probar
so.Plot(ventas, x="region", y="ingresos", color="canal").add(so.Bar(), so.Agg("sum"), so.Dodge()).show()
```

Dodge coloca lado a lado los grupos de color.

### Resultado

Cuatro barras agrupadas.

## Para recordar

Las transformaciones se aplican después de los estadísticos, en el orden indicado.
