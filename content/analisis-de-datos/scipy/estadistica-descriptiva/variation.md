---
titulo: Coeficiente de variación
orden: 100
busqueda:
  - variation
  - cv
  - dispersion
  - relativa
plantilla: curso
---

## Explicación

Divide la desviación estándar entre la media para comparar dispersión relativa.

## Ejemplo [1] · Medir variabilidad relativa

```python probar
print(round(stats.variation(ventas, ddof=1)*100, 2))
```

El resultado está en porcentaje.

### Resultado

```text
33.5
```

## Para recordar

Tiene sentido en escalas de razón y con media positiva alejada de cero.
