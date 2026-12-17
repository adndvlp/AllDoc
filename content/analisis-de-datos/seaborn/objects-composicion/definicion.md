---
titulo: "Objects API: composición y exportación"
orden: 10
busqueda:
  - "Objects API: composición y exportación"
  - Comparar regiones
plantilla: curso
---

## Explicación

Objects puede dividir gráficos en facetas, construir pares de variables y controlar el diseño.

## Ejemplo [1] · Comparar regiones

```python probar
so.Plot(ventas, x="inversion", y="ingresos").facet(col="region").add(so.Dot()).show()
```

Se crea un panel por región.

### Resultado

Dos dispersiones.

## Para recordar

`facet()` separa subconjuntos y `pair()` repite el gráfico para diferentes variables.
