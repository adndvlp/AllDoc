---
titulo: ndarray y fundamentos
orden: 10
busqueda:
  - ndarray y fundamentos
  - comparar dos formas de multiplicar ventas
  - qué es y cómo se usa.
plantilla: curso
---

## Explicación

Un ndarray contiene elementos de un mismo dtype organizados en cero o más ejes. Se usa para operar sobre colecciones numéricas sin recorrerlas manualmente.

## Ejemplo [1] · Comparar dos formas de multiplicar ventas

```python probar
print([10, 20] * 2)
print(np.array([10, 20]) * 2)
```

La primera línea repite los elementos; la segunda multiplica los importes por dos.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[10, 20, 10, 20]
[20 40]
```

## Para recordar

Un array tiene forma, tipo y elementos; una lista de Python es una colección general.
