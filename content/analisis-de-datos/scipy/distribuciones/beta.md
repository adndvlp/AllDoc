---
titulo: Beta
orden: 100
busqueda:
  - beta
  - a
  - b
  - proporciones
plantilla: curso
---

## Explicación

Distribución continua entre cero y uno útil para modelar proporciones.

## Ejemplo [1] · Calcular media de una beta

```python probar
print(stats.beta.mean(a=2, b=8))
```

La media es a/(a+b).

### Resultado

```text
0.2
```

## Para recordar

a y b son parámetros de forma positivos.
