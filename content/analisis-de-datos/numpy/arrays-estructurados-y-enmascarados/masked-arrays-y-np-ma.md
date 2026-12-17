---
titulo: Masked arrays y np.ma
orden: 40
busqueda:
  - Masked arrays y np.ma
  - calcular una media excluyendo una observación.
plantilla: curso
---

## Explicación

np.ma.array guarda valores junto con una máscara; True indica un elemento oculto o inválido.

## Ejemplo [1] · Calcular una media excluyendo una observación

```python probar
a = np.ma.array([100, 200, 999], mask=[False, False, True])
print(a)
print(a.mean())
print(a.filled(0))
```

Las reducciones de np.ma excluyen elementos enmascarados; filled los reemplaza por un valor concreto.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[100 200 --]
150.0
[100 200   0]
```

## Para recordar

Las reducciones de np.ma excluyen elementos enmascarados; filled los reemplaza por un valor concreto.
