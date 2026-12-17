---
titulo: extract y choose
orden: 90
busqueda:
  - extract y choose
  - extraer importes altos y traducir códigos.
plantilla: curso
---

## Explicación

extract selecciona valores con una condición aplanada; choose elige entre arrays según índices enteros.

## Ejemplo [1] · Extraer importes altos y traducir códigos

```python probar
print(np.extract(importes > 300, importes))
print(np.choose(codigos, ['Norte', 'Centro', 'Sur']))
```

choose recibe códigos, no condiciones booleanas múltiples.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[400]
['Norte' 'Centro' 'Norte' 'Sur' 'Centro' 'Sur']
```

## Para recordar

choose recibe códigos, no condiciones booleanas múltiples.
