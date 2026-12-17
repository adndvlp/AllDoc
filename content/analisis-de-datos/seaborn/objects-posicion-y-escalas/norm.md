---
titulo: Norm
orden: 40
busqueda:
  - Norm
  - Mostrar proporción de registros
plantilla: curso
---

## Explicación

Norm divide valores agregados por una referencia, por defecto su suma, dentro de los grupos definidos.

## Ejemplo [1] · Mostrar proporción de registros

```python probar
so.Plot(ventas, x="canal").add(so.Bar(), so.Count(), so.Norm()).show()
```

Cada conteo se divide por la suma global.

### Resultado

Dos barras de 0.5.

## Para recordar

Revisa qué grupos forman el denominador antes de interpretar proporciones.
