---
titulo: copy y view
orden: 30
busqueda:
  - copy y view
  - comparar copia y vista.
plantilla: curso
---

## Explicación

copy copia los datos; view crea otra representación del mismo buffer de datos.

## Ejemplo [1] · Comparar copia y vista

```python probar
a = np.array([1, 2])
b = a.copy()
c = a.view()
c[0] = 9
print(a, b, c)
```

El cambio realizado en c aparece en a, pero b conserva los valores iniciales.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[9 2] [1 2] [9 2]
```

## Para recordar

Una vista no es una copia de seguridad; con dtype object la copia es superficial respecto a objetos internos.
