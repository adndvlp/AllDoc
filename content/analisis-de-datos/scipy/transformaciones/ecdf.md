---
titulo: Distribución acumulada empírica
orden: 40
busqueda:
  - ecdf
  - cdf
  - empirica
plantilla: curso
---

## Explicación

Estima la fracción de datos menores o iguales que un valor sin asumir una distribución teórica.

## Ejemplo [1] · Calcular fracción de pedidos hasta 120

```python probar
r = stats.ecdf(ventas)
print(r.cdf.evaluate(120))
```

Tres de cinco observaciones no superan 120.

### Resultado

```text
0.6
```

## Para recordar

Cada observación aporta 1/n a la acumulada.
