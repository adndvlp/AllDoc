---
titulo: font_manager y MathText
orden: 50
busqueda:
  - font_manager
  - FontProperties
  - mathtext
  - fórmula
plantilla: curso
---

## Explicación

`font_manager` localiza fuentes instaladas; MathText interpreta expresiones matemáticas delimitadas por signos `$`.

## Ejemplo [1] · Usar una fuente disponible y una fórmula

```python probar
fig, ax = plt.subplots()
fp = font_manager.FontProperties(family='DejaVu Sans')
ax.plot(meses,ventas)
ax.set_title(r'Ventas: $\mu$',fontproperties=fp)
```

MathText representa el símbolo griego mu.

### Resultado

Título Ventas: μ en una fuente incluida con Matplotlib.

## Para recordar

MathText no requiere una instalación de LaTeX para la sintaxis compatible.
