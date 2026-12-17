---
titulo: AutoMinorLocator
orden: 60
busqueda:
  - AutoMinorLocator
  - minor ticks
  - marcas secundarias
plantilla: curso
---

## Explicación

`AutoMinorLocator` crea subdivisiones de las marcas principales en ejes lineales con separación uniforme.

## Ejemplo [1] · Añadir subdivisiones

```python probar
fig, ax = plt.subplots()
ax.plot([0,1,2], [0,50,100])
ax.yaxis.set_major_locator(ticker.MultipleLocator(50))
ax.yaxis.set_minor_locator(ticker.AutoMinorLocator(5))
ax.grid(which='minor', axis='y', alpha=.2)
```

Divide cada intervalo principal de 50 en cinco partes.

### Resultado

Marcas menores cada 10 unidades entre marcas principales.

## Para recordar

Las marcas menores complementan las mayores.
