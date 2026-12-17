---
titulo: Importación y submódulos
orden: 20
busqueda:
  - from
  - scipy
  - import
  - stats
  - optimize
plantilla: curso
---

## Explicación

Importa el módulo o la función concreta que vas a utilizar.

## Ejemplo [1] · Obtener el rango intercuartílico con importación directa

```python probar
from scipy.stats import iqr
print(iqr(ventas))
```

`iqr` queda disponible directamente.

### Resultado

```text
20.0
```

## Para recordar

Importa solo lo que necesitas.
