---
titulo: describe
orden: 70
busqueda:
  - describe
  - resumir montos
  - pandas inspección
plantilla: curso
---

## Explicación

Resume estadísticas de columnas numéricas; include permite incluir otros tipos.

## Ejemplo [1] · Resumir montos

```python probar
pedidos['monto'].describe().round(2)
```

count excluye nulos.

### Resultado · Ver resultado en pandas 2.2.3

```text
count      7.00
mean     164.29
std       80.18
min       50.00
25%      125.00
50%      150.00
75%      200.00
max      300.00
```

## Para recordar

count excluye nulos.
