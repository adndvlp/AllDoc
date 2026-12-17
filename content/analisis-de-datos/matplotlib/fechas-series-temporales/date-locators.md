---
titulo: DateLocator y AutoDateLocator
orden: 30
busqueda:
  - DateLocator
  - MonthLocator
  - DayLocator
  - YearLocator
  - AutoDateLocator
  - ConciseDateFormatter
plantilla: curso
---

## Explicación

Los localizadores de fechas eligen marcas según intervalos de calendario. `AutoDateLocator` adapta las marcas a la escala visible.

## Ejemplo [1] · Mostrar marcas bimestrales

```python probar
fig, ax = plt.subplots()
ax.plot(fechas,ventas)
ax.xaxis.set_major_locator(mdates.MonthLocator(bymonth=[1,3,5]))
ax.xaxis.set_major_formatter(mdates.DateFormatter('%Y-%m'))
```

Se fijan los meses 1, 3 y 5.

### Resultado

Marcas en enero, marzo y mayo de 2026.

## Ejemplo [2] · Adaptar etiquetas automáticamente

```python probar
fig, ax = plt.subplots()
ax.plot(fechas,ventas)
loc = mdates.AutoDateLocator()
ax.xaxis.set_major_locator(loc)
ax.xaxis.set_major_formatter(mdates.ConciseDateFormatter(loc))
```

El formato evita repetir información innecesaria.

### Resultado

Etiquetas abreviadas que se ajustan al rango temporal.

## Para recordar

Combina el localizador con un formato de fecha adecuado.
