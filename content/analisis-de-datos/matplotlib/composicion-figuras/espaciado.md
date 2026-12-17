---
titulo: layout, tight_layout y subplots_adjust
orden: 80
busqueda:
  - tight_layout
  - constrained
  - layout
  - subplots_adjust
plantilla: curso
---

## Explicación

Los motores de layout ajustan posiciones para reducir solapamientos; `subplots_adjust()` ajusta márgenes manualmente.

## Ejemplo [1] · Ajustar automáticamente dos paneles

```python probar
fig, axs = plt.subplots(1,2,layout='constrained')
axs[0].bar(meses,ventas)
axs[1].hist(importes)
axs[0].tick_params(axis='x',labelrotation=45)
```

Constrained reserva espacio para las etiquetas.

### Resultado

Dos paneles con espacio para las marcas rotadas.

## Ejemplo [2] · Ajustar una figura después de dibujar

```python probar
fig, ax = plt.subplots()
ax.bar(meses,ventas)
ax.tick_params(axis='x',labelrotation=45)
fig.tight_layout()
```

El ajuste se calcula con las decoraciones existentes.

### Resultado

Etiquetas rotadas con margen inferior ajustado.

## Ejemplo [3] · Fijar márgenes a mano

```python probar
fig, axs = plt.subplots(2,1)
axs[0].plot(meses,ventas)
axs[1].plot(meses,metas)
fig.subplots_adjust(hspace=.5,bottom=.15)
```

`hspace` aumenta la separación entre filas.

### Resultado

Dos paneles con separación vertical mayor.

## Para recordar

Elige un método; no mezcles `tight_layout()` con layout constrained.
