---
titulo: set, get y remove
orden: 50
busqueda:
  - set
  - get_color
  - set_color
  - remove
plantilla: curso
---

## Explicación

Los métodos `set_*` o `set()` cambian propiedades, los `get_*` las consultan y `remove()` retira un objeto.

## Ejemplo [1] · Cambiar y retirar una serie

```python probar
fig, ax = plt.subplots()
a, = ax.plot(meses,ventas)
b, = ax.plot(meses,metas)
a.set(color='black',linewidth=3)
print(a.get_color())
b.remove()
```

La línea de meta desaparece y ventas cambia de estilo.

### Resultado

Salida `black`; queda una sola línea.

## Para recordar

Tras cambiar datos, recalcula límites si es necesario; al retirar un objeto, actualiza la leyenda si procede.
