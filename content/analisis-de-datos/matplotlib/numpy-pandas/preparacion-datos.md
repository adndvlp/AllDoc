---
titulo: Preparación y agregación
orden: 50
busqueda:
  - groupby
  - sum
  - sort_values
  - agregación
plantilla: curso
---

## Explicación

Antes de graficar, agrupa, suma y ordena los registros si necesitas comparar categorías resumidas.

## Ejemplo [1] · Resumir transacciones por región

```python probar
fig, ax = plt.subplots()
totales = transacciones.groupby('region')['importe'].sum().sort_values(ascending=False)
ax.bar(totales.index,totales.values)
```

Se suman las transacciones antes de dibujar.

### Resultado

Barras Norte 240, Centro 180 y Sur 120.

## Para recordar

Una barra debe representar la unidad de análisis que indica su etiqueta.
