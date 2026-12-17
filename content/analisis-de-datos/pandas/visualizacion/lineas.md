---
titulo: Líneas
orden: 30
busqueda:
  - líneas
  - visualizar ventas diarias
  - pandas visualización
plantilla: curso
---

## Explicación

Un gráfico de líneas muestra evolución sobre un eje ordenado.

## Ejemplo [1] · Visualizar ventas diarias

```python
ax = diario.plot.line(title='Ventas diarias')
ax.lines[0].get_ydata().tolist()
```

Usa un índice temporal ordenado.

### Resultado · Ver resultado en pandas 2.2.3

```text
[100, 200, 50, 150]
```

## Para recordar

Usa un índice temporal ordenado.

## Nota

Requiere matplotlib.
