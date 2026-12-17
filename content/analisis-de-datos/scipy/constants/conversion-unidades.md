---
titulo: Factores de conversión
orden: 30
busqueda:
  - constants
  - kilo
  - hour
  - mile
  - conversion
plantilla: curso
---

## Explicación

Incluye factores para unidades como kilómetro, hora y milla.

## Ejemplo [1] · Convertir tres millas a metros

```python probar
from scipy import constants
print(round(3*constants.mile, 3))
```

El resultado está en metros.

### Resultado

```text
4828.032
```

## Para recordar

Multiplica por el factor a SI.
