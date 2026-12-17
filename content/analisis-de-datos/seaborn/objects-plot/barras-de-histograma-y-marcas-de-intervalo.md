---
titulo: Barras de histograma y marcas de intervalo
orden: 80
busqueda:
  - Barras de histograma y marcas de intervalo
  - Dibujar un histograma declarativo
plantilla: curso
---

## Explicación

`Bars` es una marca eficiente para histogramas; `Band` representa un intervalo relleno.

## Ejemplo [1] · Dibujar un histograma declarativo

```python probar
so.Plot(ventas, x="ingresos").add(so.Bars(), so.Hist(bins=4)).show()
```

Hist calcula frecuencias y Bars las representa.

### Resultado

Cuatro barras de frecuencia.

## Para recordar

Las marcas se combinan con una transformación que genere sus coordenadas.
