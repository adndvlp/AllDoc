---
titulo: str.len
orden: 110
busqueda:
  - str.len
  - medir longitud de nombres
  - pandas texto
plantilla: curso
---

## Explicación

Cuenta caracteres de cada texto, incluidos espacios.

## Ejemplo [1] · Medir longitud de nombres

```python probar
clientes['nombre'].str.len()
```

Los nulos no se convierten en longitud cero.

### Resultado · Ver resultado en pandas 2.2.3

```text
0    3
1    4
2    5
3    5
4    3
```

## Para recordar

Los nulos no se convierten en longitud cero.
