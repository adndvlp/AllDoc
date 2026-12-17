---
titulo: empty
orden: 50
busqueda:
  - empty
  - reservar y completar importes.
plantilla: curso
---

## Explicación

Reserva memoria sin inicializar sus valores.

## Ejemplo [1] · Reservar y completar importes

```python probar
a = np.empty(3, dtype=int)
a[:] = [100, 200, 300]
print(a)
```

No leas empty antes de llenar todos los elementos.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[100 200 300]
```

## Para recordar

No leas empty antes de llenar todos los elementos.
