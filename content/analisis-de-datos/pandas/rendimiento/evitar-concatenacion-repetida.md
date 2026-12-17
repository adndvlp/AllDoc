---
titulo: Evitar concatenación repetida
orden: 70
busqueda:
  - evitar concatenación repetida
  - unir lotes diarios
  - pandas rendimiento
plantilla: curso
---

## Explicación

Acumula lotes en una lista y concatena una sola vez.

## Ejemplo [1] · Unir lotes diarios

```python probar
lotes = [pedidos.iloc[:3],pedidos.iloc[3:]]
pd.concat(lotes,ignore_index=True).shape
```

Concatenar dentro de cada iteración puede copiar datos repetidamente.

### Resultado · Ver resultado en pandas 2.2.3

```text
(7, 6)
```

## Para recordar

Concatenar dentro de cada iteración puede copiar datos repetidamente.
