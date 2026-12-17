---
titulo: P-value y errores estándar
orden: 40
busqueda:
  - pvalue
  - stderr
  - intercept_stderr
plantilla: curso
---

## Explicación

linregress devuelve el p-value para pendiente cero y errores estándar de los coeficientes.

## Ejemplo [1] · Consultar incertidumbre de pendiente

```python probar
r = stats.linregress(publicidad, ingresos)
print(round(r.pvalue, 4), round(r.stderr, 4), round(r.intercept_stderr, 4))
```

La incertidumbre del intercepto se obtiene por separado.

### Resultado

```text
0.0036 0.2517 0.8347
```

## Para recordar

La inferencia clásica requiere supuestos sobre errores.
