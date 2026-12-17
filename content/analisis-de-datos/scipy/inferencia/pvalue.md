---
titulo: P-value y significancia
orden: 30
busqueda:
  - pvalue
  - alpha
  - rechazar
  - significancia
plantilla: curso
---

## Explicación

El p-value mide, suponiendo H0 y el modelo, la probabilidad de un resultado al menos tan extremo como el observado según la prueba.

## Ejemplo [1] · Decidir con alpha de 0.05

```python probar
r = stats.ttest_1samp(canal_a, 100)
print(r.pvalue <= 0.05)
```

True significa rechazar H0 bajo el criterio elegido.

### Resultado

```text
True
```

## Para recordar

p menor o igual a alpha permite rechazar H0; no es probabilidad de que H0 sea verdadera.
