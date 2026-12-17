---
titulo: Limpieza, escalado y métricas
orden: 10
busqueda:
  - Limpieza, escalado y métricas
  - calcular participación por sucursal
  - qué es y cómo se usa.
plantilla: curso
---

## Explicación

Las operaciones vectorizadas permiten transformar datos, detectar valores atípicos y calcular indicadores sin recorrer cada fila.

## Ejemplo [1] · Calcular participación por sucursal

```python probar
t = ventas.sum(axis=1)
print((t / t.sum() * 100).round(2))
```

Define siempre el denominador, la política de nulos y la población que analizas.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[29.17 39.58 31.25]
```

## Para recordar

Define siempre el denominador, la política de nulos y la población que analizas.
