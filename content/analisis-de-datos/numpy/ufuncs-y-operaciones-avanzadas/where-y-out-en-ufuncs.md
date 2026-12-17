---
titulo: where y out en ufuncs
orden: 50
busqueda:
  - where y out en ufuncs
  - dividir evitando divisiones entre cero.
plantilla: curso
---

## Explicación

where indica posiciones donde calcular y out indica el destino del resultado.

## Ejemplo [1] · Dividir evitando divisiones entre cero

```python probar
a = np.array([100, 200, 300])
b = np.array([2, 0, 3])
out = np.full(3, np.nan)
np.divide(a, b, out=out, where=b != 0)
print(out)
```

Si where es falso, out conserva sus valores; inicialízalo antes de usar la máscara.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[ 50.  nan 100.]
```

## Para recordar

Si where es falso, out conserva sus valores; inicialízalo antes de usar la máscara.
