---
titulo: Barras
orden: 20
busqueda:
  - barras
  - comparar montos por estado
  - pandas visualización
plantilla: curso
---

## Explicación

Un gráfico de barras compara magnitudes de categorías discretas.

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

Una barra por grupo, no por registro sin agregar.

## Nota

Requiere matplotlib; la expresión final comprueba las alturas.
