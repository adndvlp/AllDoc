---
titulo: Histograma acumulado
orden: 70
busqueda:
  - Histograma acumulado
  - Obtener porcentaje acumulado
plantilla: curso
---

## Explicación

`cumulative=True` acumula frecuencias a lo largo de los intervalos.

## Ejemplo [1] · Obtener porcentaje acumulado

```python probar
sns.histplot(data=ventas, x="ingresos", stat="percent", cumulative=True, bins=4, color="steelblue")
```

Cada barra incorpora las frecuencias anteriores.

### Resultado

La última barra alcanza 100 %.

## Para recordar

La última barra incluye todas las observaciones del grupo.
