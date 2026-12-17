---
titulo: replace
orden: 60
busqueda:
  - replace
  - cambiar el dominio de los correos
  - pandas texto
plantilla: curso
---

## Explicación

Sustituye fragmentos de texto; regex decide si el patrón es literal o regular.

## Ejemplo [1] · Cambiar el dominio de los correos

```python probar
leads['email'].str.replace('ejemplo.com','empresa.com',regex=False)
```

str.replace no es lo mismo que reemplazar celdas completas.

### Resultado · Ver resultado en pandas 2.2.3

```text
0     ana@empresa.com
1    luis@empresa.com
2     ana@empresa.com
3                None
4     eva@empresa.com
```

## Para recordar

str.replace no es lo mismo que reemplazar celdas completas.
