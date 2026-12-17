---
titulo: errstate y seterr
orden: 40
busqueda:
  - errstate y seterr
  - controlar una división inválida.
plantilla: curso
---

## Explicación

errstate cambia temporalmente el tratamiento de errores flotantes; seterr cambia la configuración vigente y devuelve la anterior.

## Ejemplo [1] · Controlar una división inválida

```python
try:
    with np.errstate(divide='raise'):
        np.divide(1.0, 0.0)
except FloatingPointError:
    print('FloatingPointError')
anterior = np.seterr(invalid='ignore')
try:
    print(np.sqrt(-1.0))
finally:
    np.seterr(**anterior)
```

raise convierte ciertos errores flotantes en FloatingPointError; no garantiza detectar todo overflow entero. Ejecuta este ejemplo en Python local para observar FloatingPointError. El editor omite esa excepción en esta división.

### Resultado · Ver resultado en NumPy 2.3.5

```text
FloatingPointError
nan
```

## Para recordar

raise convierte ciertos errores flotantes en FloatingPointError; no garantiza detectar todo overflow entero.
