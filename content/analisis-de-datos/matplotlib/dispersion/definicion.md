---
titulo: Dispersión y relaciones
orden: 10
busqueda:
  - scatter
  - dispersión
  - correlación
plantilla: curso
---

## Explicación

`scatter()` representa cada observación con sus coordenadas x e y. Permite explorar asociaciones entre variables.

## Ejemplo [1] · Relacionar publicidad y ventas

```python probar
fig, ax = plt.subplots()
ax.scatter(publicidad, ventas)
```

Cada mes aporta una observación independiente.

### Resultado

Seis puntos con tendencia general ascendente.

## Para recordar

Una asociación visual no implica causalidad.
