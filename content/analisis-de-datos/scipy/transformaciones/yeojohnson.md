---
titulo: Yeo-Johnson
orden: 30
busqueda:
  - yeojohnson
  - lambda
  - negativos
plantilla: curso
---

## Explicación

Transformación de potencia que admite cero y valores negativos.

## Ejemplo [1] · Transformar variaciones de ingresos

```python probar
y, lam = stats.yeojohnson([-10, 0, 5, 10, 40])
print(np.round(y, 3), round(lam, 3))
```

Se transforma cada variación conservando su orden.

### Resultado

```text
[-13.932   0.      3.999   7.282  23.245] 0.802
```

## Para recordar

Útil cuando Box-Cox no admite los datos.
