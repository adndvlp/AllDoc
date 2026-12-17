---
titulo: MultipleLocator y MaxNLocator
orden: 50
busqueda:
  - MultipleLocator
  - MaxNLocator
  - ticks automáticos
plantilla: curso
---

## Explicación

`MultipleLocator` fija una separación regular; `MaxNLocator` limita aproximadamente la cantidad de intervalos con valores adecuados.

## Ejemplo [1] · Mostrar intervalos de 50

```python probar
fig, ax = plt.subplots()
ax.plot(meses, ventas)
ax.yaxis.set_major_locator(ticker.MultipleLocator(50))
```

Las marcas principales son múltiplos de 50.

### Resultado

Marcas como 100, 150, 200 según límites visibles.

## Ejemplo [2] · Reducir la cantidad de marcas

```python probar
fig, ax = plt.subplots()
ax.plot(meses, ventas)
ax.yaxis.set_major_locator(ticker.MaxNLocator(nbins=4))
```

El localizador elige intervalos legibles.

### Resultado

Hasta aproximadamente cuatro intervalos dentro de la escala.

## Para recordar

`nbins` limita intervalos, no garantiza un número exacto de etiquetas.
