---
titulo: Varianza y desviación estándar
orden: 30
busqueda:
  - var
  - std
  - ddof
  - n-1
plantilla: curso
---

## Explicación

La varianza mide dispersión cuadrática y la desviación estándar vuelve a las unidades originales.

## Ejemplo [1] · Calcular dispersión muestral

```python probar
print(round(np.var(ventas, ddof=1), 2))
print(round(np.std(ventas, ddof=1), 2))
```

Se estima la dispersión a partir de una muestra.

### Resultado

```text
2200.0
46.9
```

## Para recordar

ddof=1 usa divisor n-1; ddof=0 usa n.
