---
titulo: symlog y logit
orden: 50
busqueda:
  - symlog
  - logit
  - escala simétrica
  - probabilidades
plantilla: curso
---

## Explicación

`symlog` permite valores negativos, cero y positivos con una región lineal central; `logit` representa probabilidades estrictamente entre 0 y 1.

## Ejemplo [1] · Representar ganancias y pérdidas

```python probar
fig, ax = plt.subplots()
ax.plot([-2,-1,0,1,2], [-100,-10,0,10,100], marker='o')
ax.set_yscale('symlog', linthresh=1)
```

Cerca de cero la escala es lineal.

### Resultado

Cinco puntos visibles a ambos lados de cero.

## Ejemplo [2] · Mostrar probabilidades

```python probar
fig, ax = plt.subplots()
ax.plot([1,2,3], [.01,.5,.99], marker='o')
ax.set_yscale('logit')
```

La escala expande las regiones próximas a los extremos.

### Resultado

Tres probabilidades válidas en una escala logit.

## Para recordar

No uses `logit` para valores iguales a 0 o 1.
