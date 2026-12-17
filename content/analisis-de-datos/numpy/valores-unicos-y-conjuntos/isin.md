---
titulo: isin
orden: 50
busqueda:
  - isin
  - filtrar pedidos de determinados clientes.
plantilla: curso
---

## Explicación

Comprueba si cada elemento aparece en una colección de referencia.

## Ejemplo [1] · Filtrar pedidos de determinados clientes

```python probar
print(importes[np.isin(clientes, [1, 3])])
```

Devuelve una máscara con la misma forma de la entrada.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[100 150 400 200]
```

## Para recordar

Devuelve una máscara con la misma forma de la entrada.
