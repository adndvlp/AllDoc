---
titulo: StringDType y texto de longitud fija
orden: 50
busqueda:
  - StringDType y texto de longitud fija
  - comparar asignación de textos largos.
plantilla: curso
---

## Explicación

Los dtypes U tienen longitud fija en caracteres; StringDType almacena cadenas de longitud variable.

## Ejemplo [1] · Comparar asignación de textos largos

```python probar
a = np.array(['MX'], dtype='U2')
a[0] = 'Mexico'
b = np.array(['MX'], dtype=np.dtypes.StringDType())
b[0] = 'Mexico'
print(a, b)
```

Asignar una cadena demasiado larga a un dtype U puede truncarla; StringDType requiere NumPy 2 o posterior.

### Resultado · Ver resultado en NumPy 2.3.5

```text
['Me'] ['Mexico']
```

## Para recordar

Asignar una cadena demasiado larga a un dtype U puede truncarla; StringDType requiere NumPy 2 o posterior.
