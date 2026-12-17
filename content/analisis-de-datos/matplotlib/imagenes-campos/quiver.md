---
titulo: quiver
orden: 30
busqueda:
  - quiver
  - vectores
  - dirección
plantilla: curso
---

## Explicación

`quiver()` dibuja flechas a partir de posiciones y componentes de vectores.

## Ejemplo [1] · Representar direcciones de flujo

```python probar
fig, ax = plt.subplots()
ax.quiver([0,1],[0,0],[1,0],[0,1],angles='xy',scale_units='xy',scale=1)
ax.set_xlim(-.5,2)
ax.set_ylim(-.5,1.5)
ax.set_aspect('equal')
```

La primera flecha tiene vector (1,0) y la segunda (0,1).

### Resultado

Una flecha hacia la derecha y otra hacia arriba.

## Para recordar

Las componentes U y V indican dirección horizontal y vertical.
