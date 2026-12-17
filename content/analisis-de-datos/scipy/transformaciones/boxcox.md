---
titulo: Box-Cox
orden: 20
busqueda:
  - boxcox
  - lambda
  - normalidad
plantilla: curso
---

## Explicación

Transforma datos estrictamente positivos mediante una potencia que puede estimarse de la muestra.

## Ejemplo [1] · Transformar importes positivos

```python probar
y, lam = stats.boxcox(ventas)
print(np.round(y, 3), round(lam, 3))
```

La función estima lambda y devuelve los datos transformados.

### Resultado

```text
[0.495 0.495 0.495 0.495 0.495] -2.019
```

## Para recordar

Requiere valores mayores que cero.
