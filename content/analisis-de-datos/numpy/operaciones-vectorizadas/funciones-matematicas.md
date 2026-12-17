---
titulo: Funciones matemáticas
orden: 30
busqueda:
  - Funciones matemáticas
  - transformar importes y escalas.
plantilla: curso
---

## Explicación

sqrt, exp, log y log10 calculan raíces, exponenciales y logaritmos elemento a elemento.

## Ejemplo [1] · Transformar importes y escalas

```python probar
print(np.sqrt([1, 4, 9]))
print(np.exp([0, 1]).round(4))
print(np.log([1, np.e]).round(4))
print(np.log10([10, 100]))
```

log es el logaritmo natural; para datos reales requiere entradas positivas para resultados finitos.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[1. 2. 3.]
[1.     2.7183]
[0. 1.]
[1. 2.]
```

## Para recordar

log es el logaritmo natural; para datos reales requiere entradas positivas para resultados finitos.
