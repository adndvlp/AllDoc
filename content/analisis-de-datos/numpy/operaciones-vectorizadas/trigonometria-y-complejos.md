---
titulo: Trigonometría y complejos
orden: 50
busqueda:
  - Trigonometría y complejos
  - calcular una fase y su conjugado.
plantilla: curso
---

## Explicación

sin, cos y tan reciben radianes; deg2rad convierte grados. real, imag y conj operan sobre complejos.

## Ejemplo [1] · Calcular una fase y su conjugado

```python probar
print(np.sin(np.deg2rad([0, 90])).round(4))
print(np.cos([0, np.pi]).round(4))
print(np.conj([1 + 2j]))
```

Los ángulos no se expresan en grados directamente en sin y cos.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[0. 1.]
[ 1. -1.]
[1.-2.j]
```

## Para recordar

Los ángulos no se expresan en grados directamente en sin y cos.
