---
titulo: sharex y sharey
orden: 30
busqueda:
  - sharex
  - sharey
  - comparar gráficas
plantilla: curso
---

## Explicación

`sharex` y `sharey` sincronizan límites y escalas entre paneles.

## Ejemplo [1] · Comparar dos series con la misma escala

```python probar
fig, axs = plt.subplots(2,1,sharex=True,sharey=True)
axs[0].plot(meses,ventas)
axs[1].plot(meses,metas)
axs[0].set_ylim(0,250)
```

El límite vertical se aplica a ambos paneles.

### Resultado

Dos líneas con la misma escala de 0 a 250 y eje temporal compartido.

## Para recordar

Comparte escalas cuando las variables y unidades sean comparables.
