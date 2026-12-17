---
titulo: Dodge y Stack
orden: 20
busqueda:
  - Dodge y Stack
  - Apilar totales por región
plantilla: curso
---

## Explicación

Dodge separa marcas que coinciden en posición; Stack las apila.

## Ejemplo [1] · Apilar totales por región

```python probar
so.Plot(ventas, x="region", y="ingresos", color="canal").add(so.Bar(), so.Agg("sum"), so.Stack()).show()
```

Los totales de canales se suman visualmente.

### Resultado

Dos barras apiladas con alturas 960 y 1120.

## Para recordar

Apilar sumas tiene sentido cuando representan componentes aditivos.
