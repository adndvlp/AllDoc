---
titulo: FuncFormatter y StrMethodFormatter
orden: 70
busqueda:
  - FuncFormatter
  - StrMethodFormatter
  - moneda
  - formato
plantilla: curso
---

## Explicación

`FuncFormatter` llama una función para cada marca; `StrMethodFormatter` usa una plantilla con `x` y `pos`.

## Ejemplo [1] · Mostrar pesos en las marcas

```python probar
fig, ax = plt.subplots()
ax.bar(regiones, ventas_region*1000)
ax.yaxis.set_major_formatter(ticker.FuncFormatter(lambda x, pos: f'${x:,.0f}'))
```

La función recibe el valor y la posición de la marca.

### Resultado

Etiquetas monetarias como $100,000.

## Ejemplo [2] · Mostrar unidades con una plantilla

```python probar
fig, ax = plt.subplots()
ax.bar(regiones, ventas_region)
ax.yaxis.set_major_formatter(ticker.StrMethodFormatter('{x:.0f} mil'))
```

La plantilla usa el valor `x`.

### Resultado

Marcas como 100 mil y 200 mil.

## Para recordar

Los valores siguen siendo numéricos; solo cambia su presentación.
