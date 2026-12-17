---
titulo: Nulos, infinitos y datos inválidos
orden: 10
busqueda:
  - Nulos, infinitos y datos inválidos
  - identificar valores problemáticos
  - qué es y cómo se usa.
plantilla: curso
---

## Explicación

NaN representa un valor flotante indefinido o faltante; inf representa infinito. NumPy dispone de máscaras y reducciones específicas para tratarlos.

## Ejemplo [1] · Identificar valores problemáticos

```python probar
print(np.isnan(invalidos))
print(np.isinf(invalidos))
print(np.isfinite(invalidos))
```

Las tres máscaras distinguen valores faltantes, infinitos y observaciones numéricas finitas.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[False  True False False False]
[False False  True  True False]
[ True False False False  True]
```

## Para recordar

NaN no se detecta comparando con ==.
