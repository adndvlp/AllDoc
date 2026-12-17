---
titulo: setdiff1d y setxor1d
orden: 70
busqueda:
  - setdiff1d y setxor1d
  - identificar clientes perdidos y exclusivos.
plantilla: curso
---

## Explicación

setdiff1d devuelve lo que está solo en el primer conjunto; setxor1d lo que está en uno u otro, pero no ambos.

## Ejemplo [1] · Identificar clientes perdidos y exclusivos

```python probar
print(np.setdiff1d([1, 2, 3], [2, 4]))
print(np.setxor1d([1, 2, 3], [2, 4]))
```

La diferencia depende del orden de los argumentos.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[1 3]
[1 3 4]
```

## Para recordar

La diferencia depende del orden de los argumentos.
