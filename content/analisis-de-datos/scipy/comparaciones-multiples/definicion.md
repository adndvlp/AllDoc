---
titulo: Comparaciones múltiples
orden: 10
busqueda:
  - false_discovery_control
  - combine_pvalues
  - bonferroni
plantilla: curso
---

## Explicación

Cuando se realizan muchos contrastes aumenta el riesgo de descubrimientos falsos. Se deben definir las familias de pruebas y ajustar según el objetivo.

## Ejemplo [1] · Ajustar tres p-values con Benjamini-Hochberg

```python probar
print(np.round(stats.false_discovery_control([0.01, 0.04, 0.2]), 4))
```

El ajuste controla la tasa esperada de falsos descubrimientos bajo condiciones de dependencia apropiadas.

### Resultado

```text
[0.03 0.06 0.2 ]
```

## Para recordar

Ajustar p-values no soluciona un diseño defectuoso.
