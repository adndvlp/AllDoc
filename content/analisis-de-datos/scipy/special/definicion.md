---
titulo: Funciones matemáticas especiales
orden: 10
busqueda:
  - special
  - expit
  - logit
  - gamma
plantilla: curso
---

## Explicación

Incluye funciones matemáticas usadas en probabilidad, modelos numéricos y transformaciones.

## Ejemplo [1] · Transformar puntuación en probabilidad

```python probar
from scipy.special import expit
print(expit(0))
```

La función logística transforma cero en 0.5.

### Resultado

```text
0.5
```

## Para recordar

Usa funciones especializadas para estabilidad numérica.
