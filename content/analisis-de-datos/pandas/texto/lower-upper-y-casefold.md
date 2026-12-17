---
titulo: lower, upper y casefold
orden: 30
busqueda:
  - lower
  - upper y casefold
  - homogeneizar nombres
  - pandas texto
plantilla: curso
---

## Explicación

Normalizan mayúsculas y minúsculas; casefold es útil en comparaciones sin distinción de caja.

## Ejemplo [1] · Homogeneizar nombres

```python probar
leads['nombre_raw'].str.strip().str.lower()
```

Normaliza antes de deduplicar si el negocio lo permite.

### Resultado · Ver resultado en pandas 2.2.3

```text
0     ana
1    luis
2     ana
3    None
4     eva
```

## Para recordar

Normaliza antes de deduplicar si el negocio lo permite.
