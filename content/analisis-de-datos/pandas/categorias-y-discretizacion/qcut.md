---
titulo: qcut
orden: 40
busqueda:
  - qcut
  - dividir ventas por cuantiles
  - pandas categorías y discretización
plantilla: curso
---

## Explicación

Crea intervalos según cuantiles de la distribución.

## Ejemplo [1] · Dividir ventas por cuantiles

```python probar
pd.qcut(pedidos['monto'],q=2,duplicates='drop').value_counts(sort=False)
```

Empates pueden producir límites repetidos; duplicates='drop' reduce intervalos.

### Resultado · Ver resultado en pandas 2.2.3

```text
monto
(49.999, 150.0]    4
(150.0, 300.0]     3
```

## Para recordar

Empates pueden producir límites repetidos; duplicates='drop' reduce intervalos.
