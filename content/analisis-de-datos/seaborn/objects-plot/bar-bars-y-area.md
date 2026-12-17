---
titulo: Bar, Bars y Area
orden: 50
busqueda:
  - Bar, Bars y Area
  - Dibujar ingresos diarios como área
plantilla: curso
---

## Explicación

Bar y Bars representan magnitudes desde una base; Area rellena el espacio entre la base y la curva.

## Ejemplo [1] · Dibujar ingresos diarios como área

```python probar
so.Plot(diarias.reset_index(), x="fecha", y="Online").add(so.Area()).show()
```

Area rellena bajo la serie de ingresos diarios.

### Resultado

Área con alturas 220, 260, 300 y 340 (no es un acumulado matemático).

## Para recordar

Selecciona la marca según el objetivo y no por la apariencia únicamente.
