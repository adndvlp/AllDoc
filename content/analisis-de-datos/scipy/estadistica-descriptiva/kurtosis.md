---
titulo: Curtosis
orden: 80
busqueda:
  - kurtosis
  - fisher
  - bias
plantilla: curso
---

## Explicación

Mide el cuarto momento estandarizado, relacionado con el peso de las colas.

## Ejemplo [1] · Calcular exceso de curtosis

```python probar
print(round(stats.kurtosis(ventas, fisher=True, bias=False), 3))
```

El valor es una estimación de exceso, no una prueba de normalidad.

### Resultado

```text
3.322
```

## Para recordar

fisher=True compara con normal = 0.
