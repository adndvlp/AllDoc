---
titulo: Tipos de datos
orden: 10
busqueda:
  - Tipos de datos
  - inspeccionar tres tipos
  - qué es y cómo se usa.
plantilla: curso
---

## Explicación

dtype determina representación, rango y operaciones de los elementos. Un ndarray ordinario no almacena un tipo independiente por celda.

## Ejemplo [1] · Inspeccionar tres tipos

```python probar
print(np.array([1, 2], dtype=np.int64).dtype)
print(np.array([1.5, 2.5], dtype=np.float64).dtype)
print(np.array([True, False]).dtype)
```

Elige el tipo según el dato y el rango que necesitas.

### Resultado · Ver resultado en NumPy 2.3.5

```text
int64
float64
bool
```

## Para recordar

Elige el tipo según el dato y el rango que necesitas.
