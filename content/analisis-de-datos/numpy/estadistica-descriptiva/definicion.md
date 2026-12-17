---
titulo: Estadística descriptiva
orden: 10
busqueda:
  - Estadística descriptiva
  - comparar media y mediana de tickets
  - qué es y cómo se usa.
plantilla: curso
---

## Explicación

Las funciones estadísticas resumen centro, dispersión y distribución de observaciones.

## Ejemplo [1] · Comparar media y mediana de tickets

```python probar
a = np.array([100, 110, 120, 130, 1000])
print(np.mean(a), np.median(a))
```

El importe de 1000 eleva la media a 292, mientras que el valor central permanece en 120.

### Resultado · Ver resultado en NumPy 2.3.5

```text
292.0 120.0
```

## Para recordar

Distingue media, mediana, cuantiles y medidas de dispersión.
