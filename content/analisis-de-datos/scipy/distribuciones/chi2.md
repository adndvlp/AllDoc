---
titulo: Chi-cuadrado
orden: 80
busqueda:
  - chi2
  - grados
  - libertad
plantilla: curso
---

## Explicación

Distribución no negativa usada en pruebas de conteos y varianzas.

## Ejemplo [1] · Obtener valor crítico superior

```python probar
print(round(stats.chi2.ppf(0.95, df=2), 4))
```

El 5% queda por encima del cuantil.

### Resultado

```text
5.9915
```

## Para recordar

Su forma depende de df.
