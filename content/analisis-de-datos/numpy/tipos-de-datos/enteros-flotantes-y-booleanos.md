---
titulo: Enteros, flotantes y booleanos
orden: 20
busqueda:
  - Enteros, flotantes y booleanos
  - inspeccionar tres tipos.
plantilla: curso
---

## Explicación

Los enteros representan cantidades discretas, los float aproximan números reales y bool representa condiciones.

## Ejemplo [1] · Inspeccionar tres tipos

```python probar
print(np.array([1, 2], dtype=np.int64).dtype)
print(np.array([1.5, 2.5], dtype=np.float64).dtype)
print(np.array([True, False]).dtype)
```

int64 y float64 usan 8 bytes; bool usa 1.

### Resultado · Ver resultado en NumPy 2.3.5

```text
int64
float64
bool
```

## Para recordar

int64 y float64 usan 8 bytes; bool usa 1.
