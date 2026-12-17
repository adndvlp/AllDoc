---
titulo: Escalares y arrays 0D
orden: 60
busqueda:
  - Escalares y arrays 0D
  - extraer un único importe.
plantilla: curso
---

## Explicación

Un escalar de NumPy tiene un tipo numérico propio; un array 0D tiene shape (). item extrae el valor Python.

## Ejemplo [1] · Extraer un único importe

```python probar
a = np.array(200)
print(a.shape, a.ndim, a.item(), type(a.item()).__name__)
```

Un array 0D tiene un elemento pero ningún eje.

### Resultado · Ver resultado en NumPy 2.3.5

```text
() 0 200 int
```

## Para recordar

Un array 0D tiene un elemento pero ningún eje.
