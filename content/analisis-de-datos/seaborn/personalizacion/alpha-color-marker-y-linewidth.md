---
titulo: alpha, color, marker y linewidth
orden: 90
busqueda:
  - alpha, color, marker y linewidth
  - Ajustar estilo de una serie
plantilla: curso
---

## Explicación

Estos parámetros controlan transparencia, color fijo, símbolos y grosor de líneas o bordes.

## Ejemplo [1] · Ajustar estilo de una serie

```python probar
sns.lineplot(data=diarias["Online"], color="teal", marker="o", linewidth=2, alpha=.8)
```

Todas las observaciones usan el estilo fijo.

### Resultado

Línea verde con cuatro marcadores circulares.

## Para recordar

Su efecto depende de la función; no equivalen a mapear variables mediante hue o style.
