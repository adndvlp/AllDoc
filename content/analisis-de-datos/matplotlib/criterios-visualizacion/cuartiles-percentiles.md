---
titulo: Distribuciones, cuartiles y percentiles
orden: 20
busqueda:
  - percentil
  - mediana
  - IQR
  - outlier
  - distribución
plantilla: curso
---

## Explicación

Los percentiles describen posiciones de una distribución y el rango intercuartílico mide la amplitud entre Q1 y Q3.

## Ejemplo [1] · Mostrar mediana y percentil 75

```python probar
fig, ax = plt.subplots()
ax.hist(importes,bins=[0,50,100,150])
p50,p75 = np.percentile(importes,[50,75])
ax.axvline(p50,label='Mediana')
ax.axvline(p75,linestyle='--',label='P75')
ax.legend()
```

Las líneas marcan percentiles calculados desde los datos.

### Resultado

Mediana en 60 y P75 en 90.

## Para recordar

Un valor atípico no es necesariamente un error; examina su contexto antes de eliminarlo.
