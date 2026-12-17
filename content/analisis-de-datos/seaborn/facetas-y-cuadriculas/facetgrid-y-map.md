---
titulo: FacetGrid y map
orden: 50
busqueda:
  - FacetGrid y map
  - Dibujar histogramas por región
plantilla: curso
---

## Explicación

`FacetGrid` crea la cuadrícula; `map` aplica una función pasando vectores por panel.

## Ejemplo [1] · Dibujar histogramas por región

```python probar
g = sns.FacetGrid(ventas, col="region")
g.map(plt.hist, "ingresos", bins=4)
```

Se aplica un histograma de Matplotlib a cada subconjunto.

### Resultado

Dos histogramas, uno por región.

## Para recordar

La función debe poder recibir los argumentos en el formato utilizado por map.
