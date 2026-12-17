---
titulo: convolve y media móvil
orden: 60
busqueda:
  - convolve y media móvil
  - suavizar tres meses de ventas.
plantilla: curso
---

## Explicación

convolve aplica un núcleo de pesos a una serie. Con pesos iguales y mode='valid' calcula promedios de ventanas completas.

## Ejemplo [1] · Suavizar tres meses de ventas

```python probar
print(np.convolve(serie, np.ones(3) / 3, mode='valid').round(2))
```

valid evita resultados de bordes incompletos; un núcleo asimétrico se invierte en la convolución.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[110.   130.   136.67 166.67]
```

## Para recordar

valid evita resultados de bordes incompletos; un núcleo asimétrico se invierte en la convolución.
