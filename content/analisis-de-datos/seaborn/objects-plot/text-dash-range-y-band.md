---
titulo: Text, Dash, Range y Band
orden: 60
busqueda:
  - Text, Dash, Range y Band
  - Mostrar intervalos de dispersión
plantilla: curso
---

## Explicación

Text muestra etiquetas; Dash representa segmentos orientados; Range y Band representan intervalos con líneas o relleno.

## Ejemplo [1] · Mostrar intervalos de dispersión

```python probar
so.Plot(ventas, x="canal", y="ingresos").add(so.Range(), so.Est(errorbar="sd")).add(so.Dot(), so.Agg()).show()
```

Est genera límites alrededor de la media y Agg calcula el punto central.

### Resultado

Dos puntos con intervalos de una desviación estándar.

## Para recordar

Range y Band necesitan límites o una transformación que los produzca.
