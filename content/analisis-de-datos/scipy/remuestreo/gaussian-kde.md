---
titulo: Estimación de densidad KDE
orden: 50
busqueda:
  - gaussian_kde
  - bandwidth
  - densidad
plantilla: curso
---

## Explicación

Estima una densidad continua suavizando observaciones con núcleos gaussianos.

## Ejemplo [1] · Consultar densidad estimada en 120

```python probar
kde = stats.gaussian_kde(ventas)
print(round(kde([120])[0], 6))
```

El resultado es densidad, no probabilidad de un importe exacto.

### Resultado

```text
0.008673
```

## Para recordar

El ancho de banda determina el suavizado.
