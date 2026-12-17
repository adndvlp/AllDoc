---
titulo: Compatibilidad y errores
orden: 50
busqueda:
  - Compatibilidad y errores
  - comprobar formas compatibles e incompatibles.
plantilla: curso
---

## Explicación

Formas incompatibles no pueden difundirse entre sí. broadcast_shapes comprueba las formas sin calcular los datos.

## Ejemplo [1] · Comprobar formas compatibles e incompatibles

```python probar
print(np.broadcast_shapes((3, 4), (4,)))
try:
    np.broadcast_shapes((3, 4), (3,))
except ValueError:
    print('ValueError: formas incompatibles')
```

Si las dimensiones enfrentadas son diferentes y ninguna vale 1, la operación falla.

### Resultado · Ver resultado en NumPy 2.3.5

```text
(3, 4)
ValueError: formas incompatibles
```

## Para recordar

Si las dimensiones enfrentadas son diferentes y ninguna vale 1, la operación falla.
