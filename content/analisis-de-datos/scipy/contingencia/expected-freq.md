---
titulo: Frecuencias esperadas
orden: 30
busqueda:
  - expected_freq
  - independencia
plantilla: curso
---

## Explicación

Calcula conteos esperados si las variables de una tabla fueran independientes.

## Ejemplo [1] · Calcular esperados A/B

```python probar
print(stats.contingency.expected_freq(conversiones))
```

Las dos filas tienen el mismo total.

### Resultado

```text
[[ 50. 150.]
 [ 50. 150.]]
```

## Para recordar

En 2D: total fila por total columna / total general.
