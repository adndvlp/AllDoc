---
titulo: shares_memory e indexación avanzada
orden: 40
busqueda:
  - shares_memory e indexación avanzada
  - comprobar una vista y una selección de índices.
plantilla: curso
---

## Explicación

shares_memory comprueba si dos arrays comparten memoria; la indexación avanzada normalmente copia.

## Ejemplo [1] · Comprobar una vista y una selección de índices

```python probar
print(np.shares_memory(ventas, ventas[:, :2]))
print(np.shares_memory(ventas, ventas[[0, 2]]))
```

No basta mirar si dos arrays contienen los mismos valores.

### Resultado · Ver resultado en NumPy 2.3.5

```text
True
False
```

## Para recordar

No basta mirar si dos arrays contienen los mismos valores.
