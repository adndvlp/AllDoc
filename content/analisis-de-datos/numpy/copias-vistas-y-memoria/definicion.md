---
titulo: Copias, vistas y memoria
orden: 10
busqueda:
  - Copias, vistas y memoria
  - modificar una selección compartida
  - qué es y cómo se usa.
plantilla: curso
---

## Explicación

Una vista comparte datos con otro array; una copia posee datos independientes. Esta diferencia afecta modificaciones y rendimiento.

## Ejemplo [1] · Modificar una selección compartida

```python probar
a = importes.copy()
b = a[:2]
b[0] = 999
print(a)
```

Cambiar b[0] modifica también a[0], porque el slice comparte la memoria de a.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[999 250 150 400 300 200]
```

## Para recordar

Asignar b = a no copia; comprueba memoria compartida cuando sea importante.
