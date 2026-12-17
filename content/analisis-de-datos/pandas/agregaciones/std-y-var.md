---
titulo: std y var
orden: 50
busqueda:
  - std y var
  - medir dispersión de montos
  - pandas agregaciones
plantilla: curso
---

## Explicación

Miden dispersión mediante desviación estándar y varianza; ddof=1 es el valor muestral por defecto.

## Ejemplo [1] · Medir dispersión de montos

```python probar
pedidos['monto'].agg(['std','var']).round(2)
```

Usa ddof=0 para una población completa cuando proceda.

### Resultado · Ver resultado en pandas 2.2.3

```text
std      80.18
var    6428.57
```

## Para recordar

Usa ddof=0 para una población completa cuando proceda.
