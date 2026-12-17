---
titulo: diag, trace, tril y triu
orden: 60
busqueda:
  - diag, trace, tril y triu
  - inspeccionar una matriz de relaciones.
plantilla: curso
---

## Explicación

diag extrae o construye diagonales, trace suma la diagonal y tril/triu conservan partes triangulares.

## Ejemplo [1] · Inspeccionar una matriz de relaciones

```python probar
a = np.array([[1, 2], [3, 4]])
print(np.diag(a), np.trace(a))
print(np.tril(a))
print(np.triu(a))
```

tril y triu ponen cero fuera del triángulo seleccionado.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[1 4] 5
[[1 0]
 [3 4]]
[[1 2]
 [0 4]]
```

## Para recordar

tril y triu ponen cero fuera del triángulo seleccionado.
