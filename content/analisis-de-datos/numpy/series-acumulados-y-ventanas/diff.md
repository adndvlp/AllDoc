---
titulo: diff
orden: 30
busqueda:
  - diff
  - calcular cambios entre meses.
plantilla: curso
---

## Explicación

Calcula diferencias entre elementos consecutivos; n repite la operación.

## Ejemplo [1] · Calcular cambios entre meses

```python probar
print(np.diff(serie))
print(np.diff(serie, prepend=serie[0]))
```

diff resta cada mes del anterior en el sentido actual menos previo; prepend conserva la longitud con una diferencia inicial de cero.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[ 20 -10  50 -20  60]
[  0  20 -10  50 -20  60]
```

## Para recordar

El resultado tiene un elemento menos en el eje por cada diferencia, salvo que añadas prepend o append.
