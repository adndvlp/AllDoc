---
titulo: histogram
orden: 60
busqueda:
  - histogram
  - distribuir tickets por rango.
plantilla: curso
---

## Explicación

Cuenta observaciones dentro de intervalos y devuelve conteos y bordes.

## Ejemplo [1] · Distribuir tickets por rango

```python probar
cuentas, bordes = np.histogram(importes, bins=[0, 200, 400, 600])
print(cuentas, bordes)
```

Los intervalos son cerrados a la izquierda y abiertos a la derecha salvo el último, que incluye el extremo derecho.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[2 3 1] [  0 200 400 600]
```

## Para recordar

Los intervalos son cerrados a la izquierda y abiertos a la derecha salvo el último, que incluye el extremo derecho.
