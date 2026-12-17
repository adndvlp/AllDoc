---
titulo: fill_between
orden: 30
busqueda:
  - área
  - banda
  - fill_between
plantilla: curso
---

## Explicación

`fill_between()` rellena el espacio entre dos curvas o entre una curva y una línea base.

## Ejemplo [1] · Mostrar un intervalo alrededor de ventas

```python probar
fig, ax = plt.subplots()
ax.plot(meses, ventas)
ax.fill_between(meses, ventas-10, ventas+10, alpha=.2)
```

Los límites son 10 unidades por debajo y por encima.

### Resultado

Línea de ventas con una banda de ancho vertical 20.

## Para recordar

Los límites deben corresponder a las mismas coordenadas x.
