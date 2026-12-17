---
titulo: Combinar y dividir arrays
orden: 10
busqueda:
  - Combinar y dividir arrays
  - unir dos periodos de ventas
  - qué es y cómo se usa.
plantilla: curso
---

## Explicación

Concatenate une arrays por un eje existente; stack crea un eje nuevo. Split separa un array en partes.

## Ejemplo [1] · Unir dos periodos de ventas

```python probar
print(np.concatenate([ventas[:, :2], ventas[:, 2:]], axis=1))
print(np.concatenate([[100, 200], [300]]))
```

Comprueba que las dimensiones no combinadas sean compatibles.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[[100 150 200 250]
 [150 200 250 350]
 [200 200 200 150]]
[100 200 300]
```

## Para recordar

Comprueba que las dimensiones no combinadas sean compatibles.
