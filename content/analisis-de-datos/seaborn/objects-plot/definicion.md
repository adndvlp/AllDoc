---
titulo: "Objects API: Plot y capas"
orden: 10
busqueda:
  - "Objects API: Plot y capas"
  - Crear un gráfico declarativo
plantilla: curso
---

## Explicación

`seaborn.objects` ofrece una interfaz declarativa: se define qué variables representar, qué marcas usar y qué transformaciones aplicar.

## Ejemplo [1] · Crear un gráfico declarativo

```python probar
so.Plot(ventas, x="inversion", y="ingresos").add(so.Dot()).show()
```

Plot asigna variables y Dot define la marca.

### Resultado

Diagrama de dispersión.

## Para recordar

Es una API distinta de `sns.scatterplot`; `add()` añade capas.
