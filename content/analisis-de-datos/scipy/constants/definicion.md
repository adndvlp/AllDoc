---
titulo: Constantes y conversiones
orden: 10
busqueda:
  - constants
  - pi
  - speed_of_light
  - physical_constants
plantilla: curso
---

## Explicación

Proporciona constantes matemáticas, físicas y factores de unidades definidos en SI.

## Ejemplo [1] · Convertir kilovatios-hora a julios

```python probar
from scipy import constants
print(2*constants.kilo*constants.hour)
```

Dos kWh equivalen a dos mil vatios durante 3600 segundos.

### Resultado

```text
7200000.0
```

## Para recordar

Verifica las unidades antes de operar.
