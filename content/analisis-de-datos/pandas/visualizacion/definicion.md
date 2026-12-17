---
titulo: Visualización
orden: 10
busqueda:
  - visualización
  - qué es visualización
  - cómo usar visualización en pandas
plantilla: curso
---

## Explicación

plot usa un backend gráfico para convertir Series y DataFrames en visualizaciones.

## Ejemplo [1] · Comparar montos por estado

```python
ax = pedidos.groupby('estado')['monto'].sum().plot.bar(title='Monto por estado',ylabel='Monto')
[p.get_height() for p in ax.patches]
```

Una barra por grupo, no por registro sin agregar.

### Resultado · Ver resultado en pandas 2.2.3

```text
[np.int64(200), np.int64(950)]
```

## Para recordar

Agrega y ordena según la pregunta antes de graficar.

## Nota

Requiere matplotlib; la expresión final comprueba las alturas.
