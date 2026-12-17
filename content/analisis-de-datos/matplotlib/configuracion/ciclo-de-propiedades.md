---
titulo: cycler y set_prop_cycle
orden: 40
busqueda:
  - cycler
  - set_prop_cycle
  - ciclo de colores
plantilla: curso
---

## Explicación

`cycler` define secuencias de propiedades que Matplotlib aplica a series sucesivas.

## Ejemplo [1] · Asignar estilos a dos series

```python probar
fig, ax = plt.subplots()
ax.set_prop_cycle(cycler(color=['navy','orange']) + cycler(linestyle=['-','--']))
ax.plot(meses,ventas)
ax.plot(meses,metas)
```

La primera serie recibe azul marino y continua; la segunda naranja y discontinua.

### Resultado

Dos líneas con los estilos definidos.

## Para recordar

Con `+` combinas ciclos de igual longitud elemento por elemento.
