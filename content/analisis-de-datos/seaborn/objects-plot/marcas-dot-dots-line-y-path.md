---
titulo: Marcas Dot, Dots, Line y Path
orden: 40
busqueda:
  - Marcas Dot, Dots, Line y Path
  - Mostrar ingresos diarios
plantilla: curso
---

## Explicación

`Dot` y `Dots` representan puntos; `Line` conecta según el orden de orientación y `Path` conserva el orden de entrada.

## Ejemplo [1] · Mostrar ingresos diarios

```python probar
so.Plot(diarias.reset_index(), x="fecha", y="Online").add(so.Line()).add(so.Dot()).show()
```

La línea conecta las fechas y los puntos muestran las observaciones.

### Resultado

Cuatro puntos conectados con valores 220, 260, 300 y 340.

## Para recordar

Usa Line para tendencias ordenadas y Path cuando importa el recorrido original.
