---
titulo: División segura
orden: 40
busqueda:
  - división segura
  - calcular tasa de conversión
  - pandas funciones numéricas
plantilla: curso
---

## Explicación

Reemplaza denominadores cero por nulos antes de dividir.

## Ejemplo [1] · Calcular tasa de conversión

```python probar
visitas = pd.Series([10,0,20])
compras = pd.Series([2,0,5])
(compras / visitas.replace(0,np.nan)*100).round(2)
```

Un ratio indefinido no equivale a cero.

### Resultado · Ver resultado en pandas 2.2.3

```text
0    20.0
1     NaN
2    25.0
```

## Para recordar

Un ratio indefinido no equivale a cero.
