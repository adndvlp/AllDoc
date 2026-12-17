---
titulo: DateFormatter
orden: 20
busqueda:
  - DateFormatter
  - strftime
  - fechas
  - "%Y-%m"
plantilla: curso
---

## Explicación

`DateFormatter` aplica un formato de fecha a las etiquetas de las marcas.

## Ejemplo [1] · Mostrar año y mes

```python probar
fig, ax = plt.subplots()
ax.plot(fechas,ventas)
ax.xaxis.set_major_locator(mdates.MonthLocator())
ax.xaxis.set_major_formatter(mdates.DateFormatter('%Y-%m'))
fig.autofmt_xdate()
```

Se muestra una marca por mes.

### Resultado

Etiquetas como 2026-01 y 2026-02.

## Para recordar

El formato de las etiquetas no cambia las fechas originales.
