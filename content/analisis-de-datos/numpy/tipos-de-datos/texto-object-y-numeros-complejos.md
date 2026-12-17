---
titulo: Texto, object y números complejos
orden: 30
busqueda:
  - Texto, object y números complejos
  - comparar tres representaciones.
plantilla: curso
---

## Explicación

Los arrays pueden almacenar cadenas, objetos Python o complejos. object pierde muchas ventajas de la representación numérica homogénea.

## Ejemplo [1] · Comparar tres representaciones

```python probar
print(np.array(['Norte', 'Sur']).dtype.kind)
print(np.array([1, 'Sur'], dtype=object))
print(np.array([1 + 2j]).dtype.kind)
```

No mezcles textos y números en una matriz destinada al cálculo.

### Resultado · Ver resultado en NumPy 2.3.5

```text
U
[1 'Sur']
c
```

## Para recordar

No mezcles textos y números en una matriz destinada al cálculo.
