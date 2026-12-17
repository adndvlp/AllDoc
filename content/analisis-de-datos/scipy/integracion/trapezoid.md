---
titulo: trapezoid
orden: 30
busqueda:
  - trapezoid
  - datos
  - tiempo
plantilla: curso
---

## Explicación

Aproxima la integral de valores observados usando trapecios entre puntos.

## Ejemplo [1] · Acumular una tasa medida en tres instantes

```python probar
from scipy.integrate import trapezoid
print(trapezoid([10,20,30], x=[0,1,3]))
```

Las anchuras de los intervalos son uno y dos.

### Resultado

```text
65.0
```

## Para recordar

Proporciona x para intervalos irregulares.
