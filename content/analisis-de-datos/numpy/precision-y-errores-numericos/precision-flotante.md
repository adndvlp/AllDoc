---
titulo: Precisión flotante
orden: 30
busqueda:
  - Precisión flotante
  - comparar cálculo aproximado y centavos.
plantilla: curso
---

## Explicación

Los números binarios de punto flotante no representan exactamente todos los decimales. finfo.eps mide separación relativa cerca de uno.

## Ejemplo [1] · Comparar cálculo aproximado y centavos

```python probar
print(format(0.1 + 0.2, '.17f'))
print(10 + 20)
print(np.finfo(np.float32).eps)
```

Para dinero exacto, considera enteros en centavos o Decimal según el entorno.

### Resultado · Ver resultado en NumPy 2.3.5

```text
0.30000000000000004
30
1.1920929e-07
```

## Para recordar

Para dinero exacto, considera enteros en centavos o Decimal según el entorno.
