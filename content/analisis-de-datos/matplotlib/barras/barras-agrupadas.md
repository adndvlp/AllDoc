---
titulo: Barras agrupadas
orden: 30
busqueda:
  - grouped bar
  - barras lado a lado
  - width
plantilla: curso
---

## Explicación

Desplaza las barras de cada serie sobre el eje x para comparar valores lado a lado.

## Ejemplo [1] · Comparar ventas y metas regionales

```python probar
fig, ax = plt.subplots()
x = np.arange(len(regiones))
w = 0.35
ax.bar(x-w/2, ventas_region, width=w, label='Ventas')
ax.bar(x+w/2, meta_region, width=w, label='Meta')
ax.set_xticks(x, regiones)
ax.legend()
```

Los desplazamientos evitan que se superpongan las barras.

### Resultado

Tres pares de barras: 240/220, 180/200 y 120/150.

## Para recordar

Usa posiciones numéricas y offsets; las categorías van en las marcas del eje.
