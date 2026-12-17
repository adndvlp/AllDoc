---
titulo: AND, OR y NOT
orden: 40
busqueda:
  - AND, OR y NOT
  - filtrar importes en un intervalo.
plantilla: curso
---

## Explicación

&, | y ~ combinan máscaras elemento a elemento; logical_and, logical_or y logical_not son sus equivalentes booleanos.

## Ejemplo [1] · Filtrar importes en un intervalo

```python probar
m = (importes >= 150) & (importes <= 300)
print(importes[m])
print(importes[(importes < 150) | (importes > 300)])
print(importes[~m])
print(np.array_equal(m, np.logical_and(importes >= 150, importes <= 300)))
print(np.logical_or(importes < 150, importes > 300))
print(np.logical_not(m))
```

Usa paréntesis alrededor de las comparaciones; no uses and/or con arrays de varios elementos.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[250 150 300 200]
[100 400]
[100 400]
True
[ True False False  True False False]
[ True False False  True False False]
```

## Para recordar

Usa paréntesis alrededor de las comparaciones; no uses and/or con arrays de varios elementos.
