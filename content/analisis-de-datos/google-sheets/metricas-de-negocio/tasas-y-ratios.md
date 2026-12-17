---
titulo: Tasas y ratios
orden: 50
busqueda:
  - Tasas y ratios
  - calcular tasa de pedidos completados
plantilla: curso
---

## Explicación

Dividen un numerador por una base definida; el formato porcentaje solo cambia presentación.

## Ejemplo [1] · Calcular tasa de pedidos completados

```excel probar
=COUNTIF(Ventas!H2:H9,"completed")/COUNTA(Ventas!A2:A9)
```

### Resultado

75% con formato porcentaje; no es conversión de visitantes a compra.

## Para recordar

IFERROR puede ocultar denominador cero; compruébalo explícitamente.
