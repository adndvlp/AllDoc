---
titulo: units
orden: 50
busqueda:
  - units
  - Trazar una línea por tienda
plantilla: curso
---

## Explicación

`units` permite dibujar una trayectoria por unidad de muestreo sin agregar líneas entre unidades.

## Ejemplo [1] · Trazar una línea por tienda

```python probar
sns.lineplot(data=ventas, x="fecha", y="ingresos", hue="canal", units="sucursal", estimator=None)
```

La sucursal separa las trayectorias sin crear una leyenda por cada una.

### Resultado

Cuatro líneas agrupadas por canal.

## Para recordar

Con `lineplot`, utiliza `estimator=None` cuando pasas `units`.
