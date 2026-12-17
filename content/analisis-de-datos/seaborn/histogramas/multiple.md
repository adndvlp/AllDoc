---
titulo: multiple
orden: 50
busqueda:
  - multiple
  - Comparar la composición de cada intervalo
plantilla: curso
---

## Explicación

Controla si los histogramas de varios grupos se superponen, apilan, separan o rellenan proporcionalmente.

## Ejemplo [1] · Comparar la composición de cada intervalo

```python probar
sns.histplot(data=ventas, x="ingresos", hue="canal", bins=4, multiple="fill")
```

Cada intervalo no vacío se normaliza a una altura de 1.

### Resultado

Barras apiladas que muestran proporción por canal.

## Para recordar

`layer`, `stack`, `dodge` y `fill` expresan comparaciones distintas.
