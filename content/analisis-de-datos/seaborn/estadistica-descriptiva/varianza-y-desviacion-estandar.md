---
titulo: Varianza y desviación estándar
orden: 30
busqueda:
  - Varianza y desviación estándar
  - Calcular dispersión muestral
plantilla: curso
---

## Explicación

Miden dispersión; la varianza usa unidades al cuadrado y la desviación estándar vuelve a las unidades originales.

## Ejemplo [1] · Calcular dispersión muestral

```python probar
s = ventas["ingresos"]
print(round(s.var(ddof=1), 2), round(s.std(ddof=1), 2))
```

Pandas utiliza el denominador n-1.

### Resultado

Varianza 746.67 y desviación estándar 27.33.

## Para recordar

Indica si usas población (`ddof=0`) o muestra (`ddof=1`).
