---
titulo: subplot y subplots
orden: 20
busqueda:
  - subplot
  - nrows
  - ncols
  - subplots
  - squeeze
plantilla: curso
---

## Explicación

`subplot()` crea o selecciona un panel individual por posición; `subplots()` devuelve varios paneles a la vez.

## Ejemplo [1] · Crear dos paneles con pyplot

```python probar
plt.figure(figsize=(6,4))
plt.subplot(2,1,1)
plt.plot(meses,ventas)
plt.subplot(2,1,2)
plt.bar(regiones,ventas_region)
```

Cada llamada selecciona una posición de una rejilla de 2 filas y 1 columna.

### Resultado

Dos gráficas colocadas verticalmente.

## Ejemplo [2] · Acceder a una rejilla de paneles

```python probar
fig, axs = plt.subplots(nrows=2,ncols=2,squeeze=False)
axs[0,0].plot(meses,ventas)
axs[1,1].bar(regiones,ventas_region)
```

`squeeze=False` mantiene el array bidimensional.

### Resultado

Dos paneles con datos y dos vacíos en una rejilla de cuatro.

## Para recordar

`subplot` usa posiciones desde 1; los índices del array de `subplots` empiezan en 0.
