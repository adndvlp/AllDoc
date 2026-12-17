---
titulo: Orden descendente y estabilidad
orden: 30
busqueda:
  - Orden descendente y estabilidad
  - obtener importes de mayor a menor.
plantilla: curso
---

## Explicación

Puedes invertir el orden ascendente o usar argsort de negativos en datos numéricos apropiados. stable conserva orden de empates.

## Ejemplo [1] · Obtener importes de mayor a menor

```python probar
a = np.array([200, 300, 300, 100])
i = np.argsort(-a, kind='stable')
print(i)
print(a[i])
```

Invertir un orden ascendente también invierte empates; para importes positivos usa argsort(-a, kind='stable').

### Resultado · Ver resultado en NumPy 2.3.5

```text
[1 2 0 3]
[300 300 200 100]
```

## Para recordar

Invertir un orden ascendente también invierte empates; para importes positivos usa argsort(-a, kind='stable').
