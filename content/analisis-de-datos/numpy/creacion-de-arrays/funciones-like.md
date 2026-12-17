---
titulo: Funciones like
orden: 70
busqueda:
  - Funciones like
  - inicializar una previsión del mismo tamaño.
plantilla: curso
---

## Explicación

zeros_like, ones_like y full_like reutilizan la forma y normalmente el dtype de otro array.

## Ejemplo [1] · Inicializar una previsión del mismo tamaño

```python probar
print(np.full_like(ventas, 50))
```

Indica dtype si el valor nuevo requiere otro tipo.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[[50 50 50 50]
 [50 50 50 50]
 [50 50 50 50]]
```

## Para recordar

Indica dtype si el valor nuevo requiere otro tipo.
