---
titulo: Agregaciones
orden: 10
busqueda:
  - agregaciones
  - qué es agregaciones
  - cómo usar agregaciones en pandas
plantilla: curso
---

## Explicación

Las agregaciones resumen varios valores en uno o varios resultados estadísticos.

## Ejemplo [1] · Comparar conteos de país

```python probar
clientes['pais'].count(), clientes['pais'].size
```

Equivalen a COUNT(columna) y COUNT(*) en una Series.

### Resultado · Ver resultado en pandas 2.2.3

```text
(4, 5)
```

## Para recordar

A diferencia de una operación elemento a elemento, reducen filas.
