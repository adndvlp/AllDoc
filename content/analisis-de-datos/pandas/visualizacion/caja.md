---
titulo: Caja
orden: 60
busqueda:
  - caja
  - mostrar distribución de montos
  - pandas visualización
plantilla: curso
---

## Explicación

El diagrama de caja resume mediana, cuartiles y posibles valores atípicos.

## Ejemplo [1] · Mostrar distribución de montos

```python
ax = pedidos['monto'].plot.box()
pedidos['monto'].median()
```

Los bigotes no siempre equivalen al mínimo y máximo.

### Resultado · Ver resultado en pandas 2.2.3

```text
150.0
```

## Para recordar

Los bigotes no siempre equivalen al mínimo y máximo.

## Nota

Requiere matplotlib; la expresión final comprueba la mediana.
