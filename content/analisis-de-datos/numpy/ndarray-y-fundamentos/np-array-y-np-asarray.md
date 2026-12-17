---
titulo: np.array y np.asarray
orden: 30
busqueda:
  - np.array y np.asarray
  - convertir ventas existentes.
plantilla: curso
---

## Explicación

array crea un array y normalmente copia; asarray evita copiar si la entrada ya es compatible.

## Ejemplo [1] · Convertir ventas existentes

```python probar
a = np.array([100, 200])
b = np.asarray(a)
print(b)
print(b is a)
```

`b is a` confirma que en este caso asarray devolvió el mismo objeto.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[100 200]
True
```

## Para recordar

asarray no garantiza independencia de memoria.
