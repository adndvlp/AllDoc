---
titulo: dtype, itemsize y nbytes
orden: 50
busqueda:
  - dtype, itemsize y nbytes
  - medir espacio de ventas.
plantilla: curso
---

## Explicación

dtype identifica el tipo, itemsize los bytes por elemento y nbytes los bytes del buffer de elementos.

## Ejemplo [1] · Medir espacio de ventas

```python probar
print(ventas.dtype, ventas.itemsize, ventas.nbytes)
```

Los doce elementos int64 ocupan ocho bytes cada uno: 96 bytes en el buffer.

### Resultado · Ver resultado en NumPy 2.3.5

```text
int64 8 96
```

## Para recordar

nbytes no incluye toda la sobrecarga de Python ni objetos referenciados.
